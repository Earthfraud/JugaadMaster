// ===== JUGAAD SCANNER — Groq Vision API Integration =====
// Uses Groq's llama-3.2-11b-vision-preview to detect components in photos

const JugaadScanner = (() => {
  const API_URL = 'Your-API_URL';
  const API_KEY = 'Your-API_KEY';
  const MODEL = 'llama-3.2-11b-vision';

  // Compress image to stay under Groq's 4MB base64 limit
  function compressImage(file, maxWidth = 1024, quality = 0.7) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Scale down if needed
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Convert to base64 JPEG
          const base64 = canvas.toDataURL('image/jpeg', quality);
          resolve(base64);
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }

  // Main scan function — sends image to Groq Vision API
  async function scanPhoto(file) {
    // Compress image for API
    const base64Image = await compressImage(file);

    const payload = {
      model: MODEL,
      messages: [
        {
          role: 'system',
          content: `You are an expert electronics and hardware component identifier. When shown a photo, you must identify ALL visible physical objects, electronic components, materials, and tools. 

Your response must be a COMMA-SEPARATED LIST of components/items — nothing else. No explanations, no categories, no numbering.

Be specific about quantities when visible (e.g., "2x red LEDs", "1x 9V battery").
Include details like colors, sizes, and types when identifiable.
Include non-electronic items too (cardboard, tape, bottles, cans, wires, tools, etc.).

Example output:
1x DC motor (5V), 3x red LEDs, 2x neodymium magnets, copper wire (approx 1 meter), 1x 9V battery, 1x plastic bottle, assorted resistors, breadboard, jumper wires, cardboard sheet`
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Identify every single component, material, tool, and object visible in this photo. List them as a comma-separated list with quantities. Be thorough — include everything you can see.'
            },
            {
              type: 'image_url',
              image_url: {
                url: base64Image
              }
            }
          ]
        }
      ],
      temperature: 0.3,
      max_tokens: 1024
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMsg = errorData?.error?.message || `API Error: ${response.status}`;
      throw new Error(errorMsg);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('No response from vision model');
    }

    // Clean up the response — remove any numbering, bullet points, etc.
    let cleaned = content
      .replace(/^\d+[\.\)]\s*/gm, '')   // Remove numbered lists
      .replace(/^[-•*]\s*/gm, '')        // Remove bullet points
      .replace(/\n+/g, ', ')             // Join lines with commas
      .replace(/,\s*,/g, ',')            // Remove double commas
      .replace(/^[\s,]+|[\s,]+$/g, '');  // Trim leading/trailing commas and spaces

    return {
      components: cleaned,
      raw: content
    };
  }

  return { scanPhoto, compressImage };
})();
