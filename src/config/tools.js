import { STUDIOS_BY_ID } from './studios';
import { DEVELOPER_TOOLS } from './developerTools';
import { TEXT_TOOLS } from './textTools';
import { BUSINESS_TOOLS } from './businessTools';
import { PDF_TOOLS } from './pdfTools';
import { SEO_TOOLS } from './seoTools';
import { AI_TOOLS } from './aiTools';
import { CREATOR_TOOLS } from './creatorTools';

/**
 * Single registry for all WESTMERE TOOLS tools.
 * Drives routes, studio cards, tool counts, mega-menu, command palette, search,
 * SEO metadata, and "Send to another tool".
 *
 * Shared tools (such as JPG to PDF or Social Media Resizer) appear in multiple studios
 * via `alsoIn`, while keeping ONE engine and ONE canonical URL (`/<studio>/<slug>`).
 */

export const IMAGE_TOOL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI Tools' },
  { id: 'optimize', label: 'Optimize & Edit' },
  { id: 'convert', label: 'Convert' },
  { id: 'create', label: 'Create & Batch' },
];

// Kept exported for backward compatibility
export const TOOL_CATEGORIES = IMAGE_TOOL_FILTERS;

export const RASTER_ACCEPT = 'image/jpeg,image/png,image/webp,image/avif,.jpg,.jpeg,.png,.webp,.avif';
export const PHOTO_ACCEPT = `${RASTER_ACCEPT},image/heic,image/heif,.heic,.heif`;

const IMAGE_TOOLS = [
  {
    id: 'ai-image-upscaler',
    slug: 'ai-image-upscaler',
    studio: 'image-tools',
    name: 'AI Image Upscaler',
    shortDesc: 'Enlarge images 2× or 4× with ESRGAN neural upscaling using tiled WebGL processing.',
    category: 'ai',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P0',
    icon: 'Maximize2',
    engine: 'upscaler',
    workspace: 'standard',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: { scale: 2, tileSize: 128, format: 'png' },
    metaTitle: 'AI Image Upscaler | WESTMERE TOOLS',
    metaDescription: 'Upscale photos and illustrations 2× or 4× in your browser using UpscalerJS ESRGAN models with tiled processing. Adjust the settings and download the.',
    howTo: [
      'Upload a JPG, PNG, WebP, or AVIF image.',
      'Choose 2× or 4× scale and a tile size (smaller tiles use less memory).',
      'Click Process to download the ESRGAN model once and upscale locally.',
      'Compare before and after with the slider, then download your result.',
    ],
    faq: [
      {
        q: 'Why is a large photo blocked at 4×?',
        a: 'Browsers enforce a maximum canvas pixel count. If the output exceeds your device limit, 4× is blocked to prevent a blank image or tab crash.',
      },
      {
        q: 'Is the model cached?',
        a: 'Yes. The UpscalerJS ESRGAN model weights are stored by the browser after the first download so later runs are much faster.',
      },
    ],
    limitation: 'Uses UpscalerJS ESRGAN Slim (2×/4×). Large inputs are blocked if the upscaled canvas exceeds browser memory limits.',
  },
  {
    id: 'image-compressor',
    slug: 'image-compressor',
    studio: 'image-tools',
    name: 'Image Compressor',
    shortDesc: 'Shrink JPG, PNG, WebP, and AVIF file sizes with @jsquash codecs and optional target KB.',
    category: 'optimize',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P0',
    icon: 'Minimize2',
    engine: 'compress',
    workspace: 'standard',
    multiple: true,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF (batch)',
    defaultOptions: { format: 'auto', quality: 78, targetKb: '' },
    metaTitle: 'Image Compressor | WESTMERE TOOLS',
    metaDescription: 'Compress one or many images in your browser using @jsquash WebAssembly codecs with quality and target KB controls. Adjust the settings and download the.',
    howTo: [
      'Drop one or more JPG, PNG, WebP, or AVIF files.',
      'Keep the original format or choose a newer one like WebP or AVIF.',
      'Adjust the quality slider or enter an optional target size in KB.',
      'Process and download individually or as a single ZIP archive.',
    ],
    faq: [
      {
        q: 'How does Target Size (KB) work?',
        a: 'For lossy formats (JPG, WebP, AVIF), WESTMERE TOOLS performs a binary search across quality levels to reach the closest size at or below your target.',
      },
      {
        q: 'Does PNG support a quality slider?',
        a: 'PNG is lossless. To reach smaller sizes with PNG, keep PNG or switch output format to WebP/AVIF for dramatic savings.',
      },
    ],
    limitation: 'AVIF encoding is CPU-intensive in WebAssembly and can take several seconds per large photo.',
  },
  {
    id: 'image-resizer',
    slug: 'image-resizer',
    studio: 'image-tools',
    name: 'Image Resizer',
    shortDesc: 'Resize by exact pixels or percentage using high-quality Lanczos resampling via pica.',
    category: 'optimize',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P0',
    icon: 'Scaling',
    engine: 'resize',
    workspace: 'standard',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: {
      mode: 'dimensions',
      width: '',
      height: '',
      percent: 50,
      lockRatio: true,
      fit: 'fit',
      format: 'auto',
      quality: 90,
      bgColor: '#FFFFFF',
    },
    metaTitle: 'Image Resizer | WESTMERE TOOLS',
    metaDescription: 'Resize images by width, height, or percentage with fit, fill, or stretch modes using pica in your browser. Adjust the settings and download the processed image.',
    howTo: [
      'Upload your image to inspect its current pixel dimensions.',
      'Switch between exact pixels and percentage scaling.',
      'Choose Fit (contain), Fill (cover crop), or Stretch.',
      'Click Process and download the crisp resized image.',
    ],
    faq: [
      {
        q: 'What is the difference between Fit, Fill, and Stretch?',
        a: 'Fit keeps the full image inside your box, Fill crops the edges to cover the exact dimensions, and Stretch forces the exact size regardless of aspect ratio.',
      },
    ],
    limitation: 'Outputs exceeding your browser canvas pixel limit are rejected with a clear message.',
  },
  {
    id: 'image-converter',
    slug: 'image-converter',
    studio: 'image-tools',
    name: 'Image Converter',
    shortDesc: 'Convert between JPG, PNG, WebP, and AVIF in any direction with transparency fill.',
    category: 'convert',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P0',
    icon: 'RefreshCw',
    engine: 'convert',
    workspace: 'standard',
    multiple: true,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF (batch)',
    defaultOptions: { format: 'webp', quality: 88, bgColor: '#FFFFFF' },
    metaTitle: 'Image Converter | WESTMERE TOOLS',
    metaDescription: 'Batch convert images between JPG, PNG, WebP, and AVIF locally with @jsquash codecs and custom background fill. Adjust the settings and download the processed.',
    howTo: [
      'Upload one or more JPG, PNG, WebP, or AVIF images.',
      'Select your target output format and quality.',
      'Pick a background colour when converting transparent images to JPG.',
      'Convert and download a single file or a ZIP.',
    ],
    faq: [
      {
        q: 'Why do I need a background colour for JPG?',
        a: 'JPG does not support transparency. Transparent pixels are flattened onto the colour you choose.',
      },
    ],
    limitation: 'Powered by @jsquash WebAssembly codecs. AVIF encoding is slower than WebP or JPEG.',
  },
  {
    id: 'background-remover',
    slug: 'background-remover',
    studio: 'image-tools',
    name: 'Background Remover',
    shortDesc: 'Remove image backgrounds on-device with erase and restore edge brushes.',
    category: 'ai',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P0',
    icon: 'Scissors',
    engine: 'bgRemove',
    workspace: 'bg-remove',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: { bgMode: 'transparent', bgColor: '#FFFFFF', model: 'isnet_fp16' },
    metaTitle: 'AI Background Remover | WESTMERE TOOLS',
    metaDescription: 'Remove backgrounds locally using @imgly/background-removal, refine edges with erase/restore brushes, or add a custom backdrop.',
    howTo: [
      'Upload a photo with a clear subject.',
      'Click Remove Background to run the on-device segmentation model.',
      'Use the Erase and Restore brushes if you need to refine hair or edges.',
      'Export as transparent PNG, solid colour, or over a custom background image.',
    ],
    faq: [
      {
        q: 'How big is the first download?',
        a: 'The segmentation model (~40 MB for fp16) downloads once into your browser cache and runs offline afterward.',
      },
      {
        q: 'What licence does this engine use?',
        a: 'It uses @imgly/background-removal (AGPL-3.0). It is isolated in its own engine file so it can be replaced with an alternative or backend API.',
      },
    ],
    limitation: 'Engine uses @imgly/background-removal (AGPL-3.0). Isolated in src/engines/image/bgRemove.js.',
  },
  {
    id: 'ai-image-enhancer',
    slug: 'ai-image-enhancer',
    studio: 'image-tools',
    name: 'AI Image Enhancer',
    shortDesc: 'Auto levels, denoise, sharpen, exposure/colour controls, live preview, optional AI upscale.',
    category: 'ai',
    template: 'file',
    status: 'working',
    priority: 'P0',
    icon: 'Sparkles',
    engine: 'enhance',
    workspace: 'enhance',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: {
      autoLevels: true,
      denoise: 15,
      sharpen: 20,
      brightness: 0,
      contrast: 8,
      saturation: 5,
      aiUpscale: false,
      format: 'jpg',
      quality: 92,
    },
    metaTitle: 'AI Image Enhancer | WESTMERE TOOLS',
    metaDescription: 'Fix flat lighting, noise, and softness with live preview adjustments and an optional ESRGAN 2× upscale pass. Adjust the settings and download the processed.',
    howTo: [
      'Upload a photo to see a live preview right away.',
      'Toggle Auto Levels and dial in denoise, sharpen, brightness, contrast, and saturation.',
      'Optionally enable the AI 2× Upscale pass for small or soft photos.',
      'Process and download the enhanced result.',
    ],
    faq: [
      {
        q: 'Does live preview run on my full image?',
        a: 'The preview runs on a fast scaled copy so sliders stay responsive. Clicking Process applies every adjustment to the full-resolution file.',
      },
    ],
    limitation: 'Optional AI upscale uses UpscalerJS ESRGAN Slim 2× and obeys browser canvas size limits.',
  },
  {
    id: 'image-cropper',
    slug: 'image-cropper',
    studio: 'image-tools',
    name: 'Image Cropper',
    shortDesc: 'Crop freely or with preset ratios using touch-friendly drag handles and zoom.',
    category: 'optimize',
    template: 'file',
    status: 'working',
    priority: 'P0',
    icon: 'Crop',
    engine: 'crop',
    workspace: 'crop',
    multiple: false,
    compareSlider: false,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: { ratio: 'free', format: 'auto', quality: 92 },
    metaTitle: 'Image Cropper | WESTMERE TOOLS',
    metaDescription: 'Crop photos with free or preset aspect ratios (1:1, 4:3, 16:9, 9:16, 4:5), touch handles, and zoom in your browser. Adjust the settings and download the.',
    howTo: [
      'Upload an image to open the interactive crop frame.',
      'Pick a preset ratio or stay on Free crop.',
      'Drag the frame or corner handles (works with mouse and touch).',
      'Click Crop Image and download at full resolution.',
    ],
    faq: [
      {
        q: 'Is quality lost when cropping?',
        a: 'No pixels are resampled. WESTMERE TOOLS extracts the exact pixel region from the full-resolution image.',
      },
    ],
    limitation: 'Respects EXIF orientation before cropping.',
  },
  {
    id: 'image-rotator',
    slug: 'image-rotator',
    studio: 'image-tools',
    name: 'Image Rotator',
    shortDesc: 'Rotate 90°/180°, straighten at any free angle, and flip horizontally or vertically.',
    category: 'optimize',
    template: 'file',
    status: 'working',
    priority: 'P0',
    icon: 'RotateCw',
    engine: 'rotate',
    workspace: 'rotate',
    multiple: false,
    compareSlider: false,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: { angle: 0, flipH: false, flipV: false, bgColor: '#FFFFFF', transparent: true, format: 'auto', quality: 92 },
    metaTitle: 'Image Rotator & Flipper | WESTMERE TOOLS',
    metaDescription: 'Rotate images by 90°, 180°, or any free angle, and flip horizontally or vertically with live preview. Adjust the settings and download the processed image.',
    howTo: [
      'Upload an image to open the live rotation preview.',
      'Use quick buttons for ±90° and 180°, or drag the free-angle slider.',
      'Toggle horizontal or vertical flip as needed.',
      'Click Process and download your rotated image.',
    ],
    faq: [
      {
        q: 'What happens to corners on a free-angle rotation?',
        a: 'For PNG and WebP you can keep corners transparent, or pick a solid background fill colour.',
      },
    ],
    limitation: 'Exact 90°/180°/270° turns keep lossless pixel geometry; free angles resample pixels.',
  },
  {
    id: 'heic-to-jpg',
    slug: 'heic-to-jpg',
    studio: 'image-tools',
    name: 'HEIC to JPG',
    shortDesc: 'Convert Apple HEIC/HEIF photos to JPG in batches directly inside your browser.',
    category: 'convert',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P1',
    icon: 'FileImage',
    engine: 'heic',
    workspace: 'standard',
    multiple: true,
    compareSlider: false,
    accept: 'image/heic,image/heif,.heic,.heif',
    acceptLabel: 'HEIC, HEIF (batch)',
    defaultOptions: { format: 'jpg', quality: 90 },
    metaTitle: 'HEIC to JPG Converter | WESTMERE TOOLS',
    metaDescription: 'Convert iPhone HEIC and HEIF photos to JPG or PNG in batches on your device with heic-to. Adjust the settings and download the processed image.',
    howTo: [
      'Select or drop one or more .heic / .heif photos.',
      'Choose JPG or PNG output and quality.',
      'Click Convert and download individually or as a ZIP file.',
    ],
    faq: [
      {
        q: 'Does it work on Windows and Android browsers?',
        a: 'Yes. Decoding happens inside WebAssembly via the heic-to library, so OS codec support is not required.',
      },
    ],
    limitation: 'Multi-image HEIC bursts decode the primary image frame.',
  },
  {
    id: 'webp-to-png',
    slug: 'webp-to-png',
    studio: 'image-tools',
    name: 'WebP to PNG',
    shortDesc: 'Batch convert WebP files to lossless PNG while preserving full alpha transparency.',
    category: 'convert',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'FileOutput',
    engine: 'convert',
    workspace: 'standard',
    multiple: true,
    compareSlider: true,
    accept: 'image/webp,.webp',
    acceptLabel: 'WebP (batch)',
    defaultOptions: { format: 'png', quality: 100, bgColor: '#FFFFFF' },
    metaTitle: 'WebP to PNG Converter | WESTMERE TOOLS',
    metaDescription: 'Convert WebP images to lossless PNG in batches while keeping transparency intact. Adjust the settings and download the processed image.',
    howTo: [
      'Drop one or more WebP files.',
      'Transparency is preserved automatically.',
      'Click Convert and download PNGs or a ZIP archive.',
    ],
    faq: [
      {
        q: 'Why is the PNG file larger than the WebP?',
        a: 'PNG is lossless and generally less compact than WebP, especially for photos.',
      },
    ],
    limitation: 'Animated WebP files export their first frame as PNG.',
  },
  {
    id: 'png-to-jpg',
    slug: 'png-to-jpg',
    studio: 'image-tools',
    name: 'PNG to JPG',
    shortDesc: 'Batch convert PNG images to JPG with a custom background colour for transparent areas.',
    category: 'convert',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'Image',
    engine: 'convert',
    workspace: 'standard',
    multiple: true,
    compareSlider: true,
    accept: 'image/png,.png',
    acceptLabel: 'PNG (batch)',
    defaultOptions: { format: 'jpg', quality: 88, bgColor: '#FFFFFF' },
    metaTitle: 'PNG to JPG Converter | WESTMERE TOOLS',
    metaDescription: 'Convert PNG files to JPG in batches on-device with quality control and a background colour picker. Adjust the settings and download the processed image.',
    howTo: [
      'Upload one or more PNG files.',
      'Pick a background colour to fill any transparent pixels.',
      'Set JPG quality and click Convert.',
    ],
    faq: [
      {
        q: 'What happens to transparency?',
        a: 'JPG does not support alpha transparency, so transparent pixels are filled with your chosen background colour.',
      },
    ],
    limitation: 'Transparency is flattened onto the selected colour.',
  },
  {
    id: 'jpg-to-pdf',
    slug: 'jpg-to-pdf',
    studio: 'image-tools',
    alsoIn: ['pdf-tools'],
    name: 'JPG to PDF',
    shortDesc: 'Combine and reorder images into a PDF with A4, Letter, or fit-to-image pages.',
    category: 'convert',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P1',
    icon: 'FileText',
    engine: 'pdf',
    workspace: 'pdf',
    multiple: true,
    compareSlider: false,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP (multiple)',
    defaultOptions: { pageSize: 'a4', orientation: 'auto', margin: 24 },
    metaTitle: 'JPG to PDF Converter | WESTMERE TOOLS',
    metaDescription: 'Merge and reorder JPG, PNG, and WebP images into a downloadable PDF using pdf-lib in your browser. Adjust the settings and download the processed image.',
    howTo: [
      'Upload one or more images.',
      'Use the arrow buttons to set page order.',
      'Select page size (A4, Letter, or Fit Image), orientation, and margins.',
      'Click Create PDF and download the document.',
    ],
    faq: [
      {
        q: 'Can I mix JPG and PNG images?',
        a: 'Yes. JPG and PNG are embedded directly; WebP/AVIF are safely converted to PNG inside the PDF.',
      },
    ],
    limitation: 'Large batches of high-resolution photos increase PDF memory usage.',
  },
  {
    id: 'svg-to-png',
    slug: 'svg-to-png',
    studio: 'image-tools',
    name: 'SVG to PNG',
    shortDesc: 'Rasterize sanitized SVGs to crisp PNG at any scale or custom width with transparency.',
    category: 'convert',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'Code2',
    engine: 'svgToPng',
    workspace: 'standard',
    multiple: false,
    compareSlider: false,
    accept: 'image/svg+xml,.svg',
    acceptLabel: 'SVG',
    defaultOptions: { mode: 'scale', scale: 2, width: 1024, transparent: true, bgColor: '#FFFFFF' },
    metaTitle: 'SVG to PNG Converter | WESTMERE TOOLS',
    metaDescription: 'Sanitize and rasterize SVG graphics to high-resolution PNG on-device with external references blocked. Adjust the settings and download the processed image.',
    howTo: [
      'Upload an SVG file. Scripts and external resource links are stripped automatically.',
      'Choose a scale multiplier (1×–8×) or set an exact output width.',
      'Keep transparency or choose a background fill colour.',
      'Click Convert and download your PNG.',
    ],
    faq: [
      {
        q: 'Why were external images or fonts not rendered?',
        a: 'For security and privacy, WESTMERE TOOLS sanitizes SVGs with DOMPurify and blocks external URLs, scripts, and foreign objects.',
      },
    ],
    limitation: 'External references, scripts, and web fonts inside SVGs are intentionally blocked for security.',
  },
  {
    id: 'png-to-svg',
    slug: 'png-to-svg',
    studio: 'image-tools',
    name: 'PNG to SVG',
    shortDesc: 'Trace logos, icons, and flat artwork into editable vector SVG using imagetracerjs.',
    category: 'convert',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'PenTool',
    engine: 'pngToSvg',
    workspace: 'standard',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'PNG, JPG, WebP',
    defaultOptions: { colors: 8, detail: 1, smoothing: 1 },
    metaTitle: 'PNG to SVG Vector Tracer | WESTMERE TOOLS',
    metaDescription: 'Convert logos, icons, and flat illustrations to SVG vectors using imagetracerjs in your browser. Adjust the settings and download the processed image.',
    howTo: [
      'Upload a logo, icon, or flat-colour illustration.',
      'Set colour count, path detail, and curve smoothing.',
      'Click Trace to SVG and inspect the vector preview.',
      'Download the clean .svg file.',
    ],
    faq: [
      {
        q: 'Why does it look posterized on photographs?',
        a: 'Vector tracing converts shapes into flat colour paths. It works best for logos, line art, and icons—not detailed photographs.',
      },
    ],
    limitation: 'Best suited for logos, icons, and flat-colour graphics—not photographs.',
  },
  {
    id: 'photo-restoration',
    slug: 'photo-restoration',
    studio: 'image-tools',
    name: 'Photo Restoration',
    shortDesc: 'Repair scratches with a brush, reduce noise, correct fade/colour cast, optional upscale.',
    category: 'ai',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'Wand2',
    engine: 'restore',
    workspace: 'restore',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: {
      denoise: 25,
      fadeCorrection: true,
      castCorrection: true,
      sharpen: 15,
      aiUpscale: false,
      brushSize: 20,
      format: 'png',
    },
    metaTitle: 'Photo Restoration Tool | WESTMERE TOOLS',
    metaDescription: 'Paint over scratches and dust to inpaint them, reduce noise, and restore faded tones in your browser. Does not reconstruct faces or colourise.',
    howTo: [
      'Upload a scanned or faded photo.',
      'Optionally paint over scratches, creases, or dust spots with the repair brush.',
      'Enable Fade Correction and Colour Cast Removal as needed.',
      'Click Restore Photo (and optional 2× upscale) to process and download.',
    ],
    faq: [
      {
        q: 'Does this tool reconstruct faces or colourise black-and-white photos?',
        a: 'No. It uses classical patch-based inpainting for scratched areas, noise reduction, and tonal/colour-cast correction. It does not invent facial details or colourise monochrome images.',
      },
    ],
    limitation: 'Does NOT reconstruct faces or colourise photos. Uses brush-guided inpainting, denoising, and tonal correction.',
  },
  {
    id: 'ai-object-remover',
    slug: 'ai-object-remover',
    studio: 'image-tools',
    name: 'AI Object Remover',
    shortDesc: 'Brush over unwanted objects to remove them with the LaMa ONNX inpainting model.',
    category: 'ai',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'Eraser',
    engine: 'inpaint',
    workspace: 'inpaint',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: { brushSize: 32, engineMode: 'lama', format: 'png' },
    metaTitle: 'AI Object Remover | WESTMERE TOOLS',
    metaDescription: 'Paint a mask over unwanted objects and erase them locally using the LaMa ONNX model with onnxruntime-web. Adjust the settings and download the processed image.',
    howTo: [
      'Upload a photo and paint over the object you want to remove.',
      'Adjust brush size or use Undo/Redo to refine the mask.',
      'Click Remove Object. On first use the LaMa ONNX model (~200 MB) downloads and caches locally.',
      'Compare before and after and download at the original image resolution.',
    ],
    faq: [
      {
        q: 'Why does the first run download a large model?',
        a: 'LaMa is a real neural inpainting model (~200 MB). It downloads directly to your browser and is cached in IndexedDB for future sessions.',
      },
      {
        q: 'What if the model cannot download on my network?',
        a: 'If your network blocks the CDN or your device is offline before caching, WESTMERE TOOLS clearly reports the failure and offers a fast local patch-inpaint fallback option.',
      },
    ],
    limitation: 'First run downloads the LaMa ONNX model (~200 MB) from Hugging Face CDN and caches it locally. Large objects over complex patterns may show soft seams.',
  },
  {
    id: 'passport-photo-maker',
    slug: 'passport-photo-maker',
    studio: 'image-tools',
    name: 'Passport Photo Maker',
    shortDesc: 'Country presets, face detection auto-align, backdrop colour, 4×6 & A4 300 DPI sheets.',
    category: 'create',
    template: 'file',
    status: 'working',
    popular: true,
    priority: 'P1',
    icon: 'UserSquare2',
    engine: 'passport',
    workspace: 'passport',
    multiple: false,
    compareSlider: false,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP',
    defaultOptions: {
      presetId: 'us-passport',
      sheetId: '4x6',
      bgColor: '#FFFFFF',
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
      cutGuides: true,
    },
    metaTitle: 'Passport Photo Maker | WESTMERE TOOLS',
    metaDescription: 'Create passport and ID photos with country presets, MediaPipe face detection, manual fine-tuning, and 4×6 or A4 print sheets at 300 DPI.',
    howTo: [
      'Upload a straight-on portrait photo taken in even lighting.',
      'Choose your country preset and optional Auto-Align with face detection.',
      'Adjust zoom, horizontal, and vertical position to match the head guides.',
      'Export a single 300 DPI photo or a 4×6 in / A4 print sheet.',
    ],
    faq: [
      {
        q: 'Are these guaranteed to be accepted by authorities?',
        a: 'No. Always verify exact head height, background shade, expression, and date rules against your official government passport guidance before submitting.',
      },
    ],
    limitation: 'Always check official government requirements before printing or submitting.',
  },
  {
    id: 'bulk-image-resizer',
    slug: 'bulk-image-resizer',
    studio: 'image-tools',
    name: 'Bulk Image Resizer',
    shortDesc: 'Resize dozens of images at once with one setting, per-file status, and ZIP export.',
    category: 'create',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'Layers',
    engine: 'resize',
    workspace: 'bulk-resize',
    multiple: true,
    compareSlider: false,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF (batch)',
    defaultOptions: {
      mode: 'dimensions',
      width: 1200,
      height: 1200,
      percent: 50,
      lockRatio: true,
      fit: 'fit',
      format: 'auto',
      quality: 86,
      bgColor: '#FFFFFF',
    },
    metaTitle: 'Bulk Image Resizer | WESTMERE TOOLS',
    metaDescription: 'Resize up to 50 images in one batch using pica resampling with per-file progress, error tracking, and ZIP download. Adjust the settings and download the.',
    howTo: [
      'Drop multiple images into the uploader.',
      'Set your target dimensions or percentage once for the whole batch.',
      'Watch per-file progress and errors as each image finishes.',
      'Download all resized files as a single ZIP archive.',
    ],
    faq: [
      {
        q: 'What if one file in the batch is corrupt?',
        a: 'Failed files are flagged clearly while the rest of the batch completes normally and can still be downloaded.',
      },
    ],
    limitation: 'Soft batch limit of 50 files per run to stay within browser memory.',
  },
  {
    id: 'social-media-resizer',
    slug: 'social-media-resizer',
    studio: 'image-tools',
    alsoIn: ['creator-tools'],
    name: 'Social Media Resizer',
    shortDesc: 'Export Instagram, YouTube, LinkedIn, Facebook, and X sizes together (crop or pad).',
    category: 'create',
    template: 'file',
    status: 'working',
    priority: 'P1',
    icon: 'Share2',
    engine: 'social',
    workspace: 'social',
    multiple: false,
    compareSlider: false,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: {
      selectedPresets: ['ig-post-square', 'ig-story', 'yt-thumb', 'li-post', 'x-post'],
      fitMode: 'crop',
      bgColor: '#FFFFFF',
      format: 'jpg',
      quality: 90,
    },
    metaTitle: 'Social Media Image Resizer | WESTMERE TOOLS',
    metaDescription: 'Resize and export images for Instagram, YouTube, LinkedIn, Facebook, and X at once with crop or pad modes. Adjust the settings and download the processed image.',
    howTo: [
      'Upload a single high-resolution source image.',
      'Check the social presets you want to export.',
      'Choose Crop (fill frame) or Pad (add solid background).',
      'Click Export Selected and download a single ZIP containing every size.',
    ],
    faq: [
      {
        q: 'Can I edit the preset sizes?',
        a: 'All platform dimensions live in src/config/socialPresets.js for easy updates.',
      },
    ],
    limitation: 'Crop mode centres the subject automatically; use Image Cropper for custom framing.',
  },
  {
    id: 'watermark-remover',
    slug: 'watermark-remover',
    studio: 'image-tools',
    name: 'Image Watermark Remover',
    shortDesc: 'Erase small, simple marks you own using the same brush-masked inpainting engine.',
    category: 'ai',
    template: 'file',
    status: 'working',
    priority: 'P2',
    icon: 'Stamp',
    engine: 'inpaint',
    workspace: 'watermark',
    multiple: false,
    compareSlider: true,
    accept: RASTER_ACCEPT,
    acceptLabel: 'JPG, PNG, WebP, AVIF',
    defaultOptions: { brushSize: 24, engineMode: 'lama', format: 'png', permissionConfirmed: false },
    metaTitle: 'Image Watermark Remover | WESTMERE TOOLS',
    metaDescription: 'Manually brush over small marks or timestamps on images you own or have permission to edit. Adjust the settings and download the processed image.',
    howTo: [
      'Confirm that you own the image or have explicit permission to edit it.',
      'Brush carefully over the small mark, timestamp, or logo.',
      'Click Remove Mark to inpaint the masked region locally.',
      'Compare before and after and download the cleaned image.',
    ],
    faq: [
      {
        q: 'Does this automatically detect stock-site watermarks?',
        a: 'No. Automatic stock watermark removal is intentionally not offered. This tool is strictly for cleaning small marks from images you own or are licensed to edit.',
      },
    ],
    limitation: 'Requires permission confirmation. Does not offer automatic stock-watermark removal.',
  },
];

export const TOOLS = [...IMAGE_TOOLS, ...DEVELOPER_TOOLS, ...TEXT_TOOLS, ...BUSINESS_TOOLS, ...PDF_TOOLS, ...SEO_TOOLS, ...AI_TOOLS, ...CREATOR_TOOLS].map((tool) => ({
  ...tool,
  canonicalUrl: `/${tool.studio}/${tool.slug}`,
}));

export const TOOLS_BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
export const TOOLS_BY_SLUG = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));

export function getCanonicalToolUrl(tool) {
  if (!tool) return '/';
  return tool.canonicalUrl || `/${tool.studio}/${tool.slug}`;
}

export function getToolsForStudio(studioId) {
  return TOOLS.filter(
    (t) => t.studio === studioId || (Array.isArray(t.alsoIn) && t.alsoIn.includes(studioId))
  );
}

export function getToolCountForStudio(studioId) {
  return getToolsForStudio(studioId).length;
}

export function getToolByStudioAndSlug(studioId, slug) {
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) return null;
  if (tool.studio === studioId) {
    return { tool, isCanonical: true };
  }
  if (Array.isArray(tool.alsoIn) && tool.alsoIn.includes(studioId)) {
    return { tool, isCanonical: false };
  }
  return null;
}

export function getPopularTools() {
  return TOOLS.filter((t) => t.popular);
}

export function getStudioForTool(tool) {
  return STUDIOS_BY_ID[tool?.studio] || null;
}

export function getFiltersForStudio(studioId) {
  if (studioId === 'image-tools') return IMAGE_TOOL_FILTERS;
  const tools = getToolsForStudio(studioId);
  const cats = [...new Set(tools.map((t) => t.category))];
  if (cats.length <= 1) return [{ id: 'all', label: 'All' }];
  const labelMap = {
    json: 'JSON',
    data: 'Data',
    encode: 'Encode',
    security: 'Security',
    code: 'Code',
    utility: 'Utilities',
    count: 'Counters',
    format: 'Format',
    clean: 'Clean',
    analyze: 'Analyze',
    generate: 'Generate',
    documents: 'Documents',
    finance: 'Finance',
    date: 'Date & Time',
    tools: 'Utilities',
    organize: 'Organize',
    edit: 'Edit & Sign',
    onpage: 'On-Page',
    generators: 'Generators',
    audit: 'HTML Audit',
    network: 'Network',
    backend: 'Needs Backend',
    writing: 'Writing',
    marketing: 'Marketing',
    career: 'Career',
    media: 'Image Gen',
    audio: 'Audio & Speech',
    video: 'Video & GIF',
    images: 'Thumbnails & Grids',
    'ai-copy': 'AI Creator Copy',
  };
  return [
    { id: 'all', label: 'All' },
    ...cats.map((c) => ({ id: c, label: labelMap[c] || c[0].toUpperCase() + c.slice(1) })),
  ];
}

export function getSuggestedToolsForFile(file) {
  const name = (file?.name || '').toLowerCase();
  const type = (file?.type || '').toLowerCase();

  if (type === 'image/heic' || type === 'image/heif' || name.endsWith('.heic') || name.endsWith('.heif')) {
    return ['heic-to-jpg'].map((id) => TOOLS_BY_ID[id]).filter(Boolean);
  }
  if (type === 'image/svg+xml' || name.endsWith('.svg')) {
    return ['svg-to-png'].map((id) => TOOLS_BY_ID[id]).filter(Boolean);
  }
  if (type === 'image/webp' || name.endsWith('.webp')) {
    return ['webp-to-png', 'image-compressor', 'image-converter', 'image-resizer']
      .map((id) => TOOLS_BY_ID[id])
      .filter(Boolean);
  }
  if (type === 'image/png' || name.endsWith('.png')) {
    return ['image-compressor', 'png-to-jpg', 'background-remover', 'png-to-svg', 'ai-image-upscaler']
      .map((id) => TOOLS_BY_ID[id])
      .filter(Boolean);
  }
  return ['image-compressor', 'background-remover', 'ai-image-upscaler', 'image-resizer', 'image-cropper', 'jpg-to-pdf']
    .map((id) => TOOLS_BY_ID[id])
    .filter(Boolean);
}

export function getSendToTargets(currentToolId) {
  const priorityIds = [
    'image-compressor',
    'image-resizer',
    'image-converter',
    'background-remover',
    'ai-image-upscaler',
    'ai-image-enhancer',
    'image-cropper',
    'image-rotator',
    'jpg-to-pdf',
    'social-media-resizer',
    'passport-photo-maker',
    'ai-object-remover',
  ];
  return priorityIds
    .filter((id) => id !== currentToolId)
    .map((id) => TOOLS_BY_ID[id])
    .filter(Boolean);
}
