import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, category, price, specs, brand } = body;

    if (!title) {
      return NextResponse.json(
        { error: 'Product title is a required parameter.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured in environment.' },
        { status: 500 }
      );
    }

    // gemini-2.5-flash is confirmed working for this API key
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: "application/json"
      }
    });

    const prompt = `
      You are Aether AI, an expert product researcher specializing in premium consumer electronics.

      STEP 1 — IDENTIFY PRODUCT TYPE:
      Read the product title carefully: "${title}"

      Classify it into EXACTLY ONE of these product types:
      - "CPU" → contains keywords like: Ryzen, Core i, Xeon, Threadripper, processor, CPU
      - "GPU" → contains keywords like: GeForce, RTX, RX, Radeon, graphics card, GPU
      - "LAPTOP" → contains keywords like: laptop, notebook, MacBook, Pavilion, ThinkPad, IdeaPad, ZenBook, XPS
      - "SMARTPHONE" → contains keywords like: iPhone, Galaxy, Pixel, phone, OnePlus, Xiaomi
      - "HEADPHONES" → contains keywords like: headphones, earbuds, AirPods, WH-, WF-, earphone
      - "SMARTWATCH" → contains keywords like: watch, Apple Watch, Galaxy Watch, Fitbit, band
      - "MONITOR" → contains keywords like: monitor, display, screen, UltraSharp, curved
      - "STORAGE" → contains keywords like: SSD, NVMe, HDD, M.2, hard drive
      - "RAM" → contains keywords like: DDR5, DDR4, RAM, memory stick, DIMM
      - "OTHER" → anything else

      STEP 2 — GENERATE SPECS FOR THAT TYPE ONLY:
      Based on the product type you identified, generate ONLY the specifications listed below for that type.
      NEVER mix specs across types. NEVER generate audio specs for a CPU. NEVER generate CPU specs for headphones.

      If product type is CPU → specifications must include ONLY:
        Cores/Threads, Base Clock, Max Boost Clock, TDP, Socket, L3 Cache, Architecture, Process Node, Integrated Graphics, Memory Support, PCIe Version

      If product type is GPU → specifications must include ONLY:
        VRAM, Memory Type, CUDA/Stream Processors, Boost Clock, TDP, Memory Bandwidth, Interface, Display Outputs

      If product type is LAPTOP → specifications must include ONLY:
        Processor, RAM, Storage, Display Size, Display Resolution, GPU, Battery Life, Operating System, Weight, Ports

      If product type is SMARTPHONE → specifications must include ONLY:
        Display, Chipset, RAM, Storage, Rear Camera, Front Camera, Battery, OS, 5G

      If product type is HEADPHONES → specifications must include ONLY:
        Driver Size, Frequency Response, Impedance, Battery Life, Connectivity, Audio Codecs, Microphone, Weight, Charging

      If product type is SMARTWATCH → specifications must include ONLY:
        Display, Battery Life, Health Sensors, GPS, Water Resistance, Compatibility, Storage, Connectivity

      If product type is MONITOR → specifications must include ONLY:
        Panel Size, Resolution, Panel Type, Refresh Rate, Response Time, Brightness, Color Gamut, Ports, HDR

      If product type is STORAGE → specifications must include ONLY:
        Capacity, Interface, Sequential Read, Sequential Write, Form Factor, NAND Type, TBW Endurance

      If product type is RAM → specifications must include ONLY:
        Capacity, Speed, Type, Latency (CAS), Voltage, Form Factor, Error Correction

      STEP 3 — ENFORCE EXACT TIER MATCHING:
      CRITICAL RULE: You MUST respect the exact model tier provided in the title.
      - If the title says "Ryzen 3", you MUST NOT return specs for a "Ryzen 5" or "Ryzen 7".
      - If the title says "Core i3", you MUST NOT return specs for a "Core i7".
      - If the title says "RTX 4060", you MUST NOT return specs for an "RTX 4090".
      If you do not know the exact specs for a lower-tier model, generate realistic conservative specs for that specific tier. Do NOT upgrade the product tier under any circumstances.

      STEP 4 — USE REAL SPECS:
      Use real-world accurate specifications for "${title}" if you know them from your training data.
      Product Title: "${title}"
      Category hint: "${category || 'auto-detect'}"
      Brand: "${brand || 'auto-detect'}"
      User-supplied specs: "${specs || 'none'}"

      STEP 5 — OUTPUT JSON:
      Return ONLY a single valid JSON object. No markdown, no explanation, no extra text.

      {
        "category": "<one of: audio | wearables | smart-home | accessories | gaming | computers | phones | monitors | storage>",
        "estimatedPrice": <realistic MSRP in USD as a number, e.g. 329>,
        "shortDescription": "<2-3 sentences, premium and compelling, specific to this exact product>",
        "seoDescription": "<SEO meta description under 155 chars>",
        "features": ["<feature 1 specific to product type>", "<feature 2>", "<feature 3>"],
        "advantages": ["<advantage 1>", "<advantage 2>", "<advantage 3>"],
        "considerations": ["<con 1>", "<con 2>"],
        "specifications": {
          "<spec name 1>": "<spec value 1>",
          "<spec name 2>": "<spec value 2>"
        },
        "tags": ["<TAG1>", "<TAG2>", "<TAG3>", "<TAG4>"]
      }
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Clean JSON response (strip markdown fences if present)
    let jsonText = responseText.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/^```json/, '').replace(/```$/, '').trim();
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```/, '').replace(/```$/, '').trim();
    }

    const generatedData = JSON.parse(jsonText);
    return NextResponse.json(generatedData);
  } catch (error: any) {
    console.error('Gemini Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate content with Gemini.' },
      { status: 500 }
    );
  }
}
