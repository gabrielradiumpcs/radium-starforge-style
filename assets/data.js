/* Radium demo catalogue. Names, parts and estimated fps are copied from radiumpcs.com.au product pages
   (read-only, 30 Nov 2026). Prices mirror the live store on that day; fps are Radium's own estimates at High settings.
   Photos are stand-in build-video stills from assets/photos (they don't show the named PC).
   fps arrays are [1080p, 1440p, 4K]. */
window.RD_DATA = (function () {
  // stills: f = file in img/, p = object-position, z = zoom, o = zoom origin
  var S = {
    sff:   { f: 'sff-lit.webp',  p: '45% 55%', z: 1.7, o: '42% 56%', alt: 'Silver small-form PC lit on the studio table' },
    hero:  { f: 'hero-wide.webp', p: '50% 50%', alt: 'Small-form PC on the workshop bench, from its build video' },
    gpuh:  { f: 'gpu-hands.webp', p: '40% 50%', alt: 'Hands peeling the film off a white graphics card' },
    aio:   { f: 'aio-box.webp',   p: '55% 50%', alt: 'Hands opening a liquid cooler box on the bench' },
    itxh:  { f: 'itx-held.webp',  p: '55% 45%', alt: 'A white mini-ITX motherboard held over the desk' },
    gpus:  { f: 'gpu-stand.webp', p: '70% 50%', z: 1.5, o: '74% 55%', alt: 'A white triple-fan graphics card standing on the bench' },
    itxb:  { f: 'itx-box.webp',   p: '40% 50%', alt: 'Hands lifting a motherboard box on the workshop desk' },
    wood:  { f: 'ws-wood.webp',   p: '50% 60%', alt: 'Black compact PC with a walnut base and a triple-fan graphics card' },
    frac:  { f: 'fractal-grey.webp', p: '50% 50%', alt: 'Grey tower PC with a glass side, on a light studio floor' }
  };
  function v(k, extra) { var o = {}; for (var a in S[k]) o[a] = S[k][a]; for (var b in (extra || {})) o[b] = extra[b]; return o; }

  // type g = gaming, w = workstation. ship: rts = ready to ship (next business day), std = usually 5-8 business days
  var P = [
    { id: 'talos-prime', name: 'Talos Prime', gpu: 'RTX 5060 Ti 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 1799, ship: 'std', tier: 1080, min: 14, img: v('hero'),
      fps: { bf6: [90, 70, 25], fn: [85, 70, 40], mr: [110, 90, 45], cs2: [235, 165, 85] } },
    { id: 'frost-core', name: 'FROST Core', gpu: 'RX 9060 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Darkflash DLM 22 White', fans: 3, price: 1799, ship: 'rts', tier: 1080, min: 12, img: v('sff'),
      fps: { bf6: [90, 60, 30], fn: [80, 60, 30], mr: [90, 65, 35], cs2: [150, 95, 45] } },
    { id: 'mecha-core', name: 'Mecha Core', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 5500', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Cooler Master NR200 Black', fans: 2, price: 1799, ship: 'rts', tier: 1080, min: 13, img: v('gpus'),
      fps: { bf6: [80, 55, 30], fn: [75, 55, 30], mr: [90, 65, 30], cs2: [150, 95, 45] } },
    { id: 'talos-core', name: 'Talos Core', gpu: 'RX 9060 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 1699, ship: 'std', tier: 1080, min: 14, img: v('frac', { p: '50% 28%' }),
      fps: { bf6: [85, 60, 30], fn: [80, 60, 30], mr: [95, 65, 35], cs2: [150, 95, 45] } },
    { id: 'kudan-elite', name: 'KUDAN Elite', gpu: 'RTX 5060 8GB', cpu: 'Ryzen 5 5600', ram: 16, ramType: 'DDR4', sto: 1, cs: 'Radium Kudan White', fans: 3, price: 1799, ship: 'std', tier: 1080, min: 15, img: v('hero', { z: 1.35, o: '55% 45%' }),
      fps: { bf6: [90, 55, 20], fn: [80, 60, 35], mr: [105, 75, 40], cs2: [215, 145, 75] } },
    { id: 'delta-core-black', name: 'Delta Core Black', gpu: 'RX 9070 GRE 12GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 3, price: 1999, ship: 'std', tier: 1440, min: 16, img: v('sff', { z: 1.25, o: '45% 50%' }),
      fps: { bf6: [115, 100, 60], fn: [95, 85, 45], mr: [115, 95, 50], cs2: [235, 155, 75] } },
    { id: 'apex-core', name: 'APEX Core', gpu: 'RTX 5060 Ti 8GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 2149, ship: 'std', tier: 1080, min: 15, img: v('gpus', { z: 2, o: '72% 50%' }),
      fps: { bf6: [115, 80, 30], fn: [90, 70, 40], mr: [110, 90, 50], cs2: [245, 170, 90] } },
    { id: 'redemption-core', name: 'Redemption Core', gpu: 'RTX 5060 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 2199, ship: 'std', tier: 1080, min: 14, img: v('hero', { z: 1.2, o: '62% 58%' }),
      fps: { bf6: [100, 55, 20], fn: [85, 60, 35], mr: [105, 75, 40], cs2: [220, 145, 75] } },
    { id: 'apex-prime', name: 'APEX Prime', gpu: 'RX 9070 GRE 12GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 2299, ship: 'std', tier: 1440, min: 16, img: v('frac', { z: 1.25, o: '50% 30%', p: '50% 30%' }),
      fps: { bf6: [115, 100, 60], fn: [95, 85, 45], mr: [115, 95, 50], cs2: [235, 155, 75] } },
    { id: 'redemption-prime', name: 'Redemption Prime', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 2299, ship: 'std', tier: 1080, min: 15, img: v('sff', { z: 1, p: '45% 55%' }),
      fps: { bf6: [105, 80, 30], fn: [85, 70, 40], mr: [105, 90, 50], cs2: [230, 170, 90] } },
    { id: 'talos-elite', name: 'Talos Elite', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 2799, ship: 'std', tier: 1440, min: 17, img: v('gpus', { z: 1.25, o: '70% 50%' }),
      fps: { bf6: [120, 120, 80], fn: [100, 95, 65], mr: [120, 115, 75], cs2: [285, 215, 105] } },
    { id: 'omen-prime', name: 'OMEN Prime', gpu: 'RTX 5070 12GB', cpu: 'Core Ultra 5 225F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 2799, ship: 'std', tier: 1440, min: 16, img: v('hero', { z: 1.5, o: '50% 40%' }),
      fps: { bf6: [105, 105, 60], fn: [90, 85, 55], mr: [110, 105, 65], cs2: [245, 225, 125] } },
    { id: 'apex-elite', name: 'APEX Elite', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 7 7700X', ram: 16, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 3049, ship: 'std', tier: 1440, min: 17, img: v('sff', { z: 2.1, o: '42% 58%' }),
      fps: { bf6: [130, 125, 80], fn: [110, 105, 65], mr: [130, 120, 75], cs2: [300, 215, 105] } },
    { id: 'delta-prime-black', name: 'Delta Prime Black', gpu: 'RTX 5070 12GB', cpu: 'Ryzen 5 7500F', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 3, price: 3099, ship: 'std', tier: 1440, min: 16, img: v('gpus', { z: 1.8, o: '75% 45%' }),
      fps: { bf6: [135, 115, 60], fn: [105, 90, 55], mr: [155, 115, 65], cs2: [305, 235, 125] } },
    { id: 'talos-ultra', name: 'Talos Ultra', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 5 7500F', ram: 16, ramType: 'DDR5', sto: 1, cs: 'Talos E2 ATX', fans: 4, price: 3199, ship: 'std', tier: 2160, min: 18, img: v('hero', { z: 1.1, o: '40% 50%' }),
      fps: { bf6: [120, 120, 85], fn: [100, 95, 70], mr: [120, 115, 85], cs2: [300, 270, 160] } },
    { id: 'delta-elite-black', name: 'Delta Elite Black', gpu: 'RX 9070 XT 16GB', cpu: 'Ryzen 7 7700X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 9, price: 3399, ship: 'std', tier: 1440, min: 18, img: v('sff', { z: 1.5, o: '38% 60%' }),
      fps: { bf6: [145, 140, 80], fn: [120, 110, 65], mr: [170, 130, 75], cs2: [305, 215, 105] } },
    { id: 'xpower-elite-black', name: 'Xpower Elite Black', gpu: 'RTX 5060 Ti 16GB', cpu: 'Ryzen 7 7700X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'DeepCool CG330 Black', fans: 6, price: 3499, ship: 'std', tier: 1080, min: 16, img: v('frac', { p: '50% 22%', z: 1.1, o: '50% 20%' }),
      fps: { bf6: [130, 90, 45], fn: [100, 75, 40], mr: [130, 90, 45], cs2: [240, 165, 85] } },
    { id: 'redemption-ultra', name: 'Redemption Ultra', gpu: 'RX 9070 XT 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Aura GC10M Black', fans: 4, price: 3849, ship: 'std', tier: 1440, min: 18, img: v('gpus', { z: 1.6, o: '68% 60%' }),
      fps: { bf6: [130, 125, 80], fn: [110, 105, 65], mr: [130, 120, 75], cs2: [300, 215, 105] } },
    { id: 'omen-elite', name: 'OMEN Elite', gpu: 'RTX 5070 Ti 16GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 3899, ship: 'std', tier: 2160, min: 19, img: v('hero', { z: 1.3, o: '35% 55%' }),
      fps: { bf6: [145, 135, 85], fn: [120, 105, 70], mr: [175, 140, 85], cs2: [365, 290, 160] } },
    { id: 'apex-ultra', name: 'APEX Ultra', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 7 7800X3D', ram: 32, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 3999, ship: 'std', tier: 2160, min: 19, img: v('sff', { z: 1.85, o: '48% 52%' }),
      fps: { bf6: [175, 145, 85], fn: [130, 105, 70], mr: [185, 140, 85], cs2: [380, 290, 160] } },
    { id: 'omen-ultra', name: 'OMEN Ultra', gpu: 'RTX 5080 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Gamdias Athena M3', fans: 4, price: 4999, ship: 'std', tier: 2160, min: 19, img: v('gpus', { z: 1.35, o: '76% 40%' }),
      fps: { bf6: [155, 145, 90], fn: [125, 110, 75], mr: [185, 155, 95], cs2: [390, 315, 180] } },
    { id: 'apex-titan', name: 'APEX Titan', gpu: 'RTX 5080 16GB', cpu: 'Ryzen 7 9800X3D', ram: 32, ramType: 'DDR5', sto: 1, cs: 'ASUS AP202 Black', fans: 6, price: 5199, ship: 'std', tier: 2160, min: 19, img: v('hero', { z: 1.6, o: '58% 48%' }),
      fps: { bf6: [195, 160, 90], fn: [140, 115, 75], mr: [200, 155, 95], cs2: [430, 320, 180] } },

    // workstations: use = cad | ai | video
    { id: 'creator-ws-core', type: 'w', use: 'video', name: 'Creator WS Core', gpu: 'RTX 5060 Ti 8GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 3249, ship: 'std', min: 16, img: v('frac', { p: '50% 28%' }) },
    { id: 'creator-ws-pro', type: 'w', use: 'video', name: 'Creator WS Pro', gpu: 'RTX 5070 12GB', cpu: 'Core Ultra 5 250K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 3849, ship: 'std', min: 17, img: v('gpus', { z: 1.5, o: '72% 52%' }) },
    { id: 'creator-ws-studio', type: 'w', use: 'video', name: 'Creator WS Studio', gpu: 'RTX 5070 Ti 16GB', cpu: 'Core Ultra 7 270K Plus', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Fractal North Charcoal', fans: 6, price: 4599, ship: 'std', min: 18, img: v('hero', { z: 1.25, o: '48% 50%' }) },
    { id: 'cadforce-ws-core', type: 'w', use: 'cad', name: 'CADFORCE WS Core', gpu: 'RTX PRO 2000 Blackwell 16GB', cpu: 'Ryzen 7 7700', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec C8 Wood', fans: 6, price: 4999, ship: 'std', min: 18, img: v('wood') },
    { id: 'cadforce-ws-pro', type: 'w', use: 'cad', name: 'CADFORCE WS Pro', gpu: 'RTX PRO 4000 Blackwell 24GB', cpu: 'Ryzen 9 9900X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec C8 Wood', fans: 6, price: 8249, ship: 'std', min: 19, img: v('hero', { z: 1.4, o: '45% 45%' }) },
    { id: 'precision-ws-core', type: 'w', use: 'ai', name: 'Precision WS Core', gpu: 'RTX 5070 12GB', cpu: 'Ryzen 7 7700', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 3799, ship: 'std', min: 17, img: v('frac', { p: '50% 30%', z: 1.15, o: '50% 30%' }) },
    { id: 'precision-ws-pro', type: 'w', use: 'ai', name: 'Precision WS Pro', gpu: 'RTX 5070 Ti 16GB', cpu: 'Ryzen 9 9900X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 4699, ship: 'std', min: 18, img: v('gpus', { z: 2, o: '72% 50%' }) },
    { id: 'precision-ws-studio', type: 'w', use: 'ai', name: 'Precision WS Studio', gpu: 'RTX 5080 16GB', cpu: 'Ryzen 9 9950X', ram: 32, ramType: 'DDR5', sto: 1, cs: 'Antec Flux Walnut Trim', fans: 6, price: 5899, ship: 'std', min: 19, img: v('sff', { z: 1.45, o: '44% 56%' }) }
  ];

  var games = [
    { k: 'fn', name: 'Fortnite' },
    { k: 'cs2', name: 'CS2' },
    { k: 'mr', name: 'Marvel Rivals' },
    { k: 'bf6', name: 'Battlefield 6' }
  ];

  var uses = {
    cad: { name: 'CAD and engineering', apps: 'SolidWorks, Revit, AutoCAD', img: v('wood') },
    ai: { name: 'AI and data', apps: 'Python, PyTorch, MATLAB', img: v('gpus') },
    video: { name: 'Video and 3D', apps: 'Premiere Pro, DaVinci Resolve, Blender', img: v('gpuh') }
  };

  // Upgrade prices mirror the live product page options on 30 Nov 2026.
  var up = {
    cool: [{ v: 'stock', label: 'Included cooler', add: 0 }, { v: 'air', label: 'Radium Air', add: 40 }, { v: 'liquid', label: 'Radium Liquid 240', add: 60 }],
    sto: [{ v: 1, label: '1 TB', add: 0 }, { v: 2, label: '2 TB', add: 200 }, { v: 4, label: '4 TB', add: 600 }],
    win: [{ v: 'none', label: 'Not included', add: 0 }, { v: 'home', label: 'Windows 11 Home', add: 179 }, { v: 'pro', label: 'Windows 11 Pro', add: 249 }],
    war: [{ v: 3, label: '3 years', add: 0 }, { v: 4, label: '4 years', add: 149 }, { v: 5, label: '5 years', add: 249 }]
  };
  function memOpts(p) {
    if (p.ram >= 32) return [{ v: 32, label: '32 GB', add: 0 }, { v: 64, label: '64 GB', add: 390 }];
    return [{ v: 16, label: '16 GB', add: 0 }, { v: 32, label: '32 GB', add: p.ramType === 'DDR4' ? 250 : 190 }];
  }

  // Add-ons as sold on today's product pages (Radium's own product photos, linked from radiumpcs.com.au)
  var CDN = 'https://radiumpcs.com.au/cdn/shop/files/';

  // Real listing photos lead (owner, 30 Nov 2026: build videos are an add-on, not the first image).
  // Galleries from radiumpcs.com.au product pages with promo overlays filtered out (research/look-r5-pc-images.json on the LOOK-R5 branch).
  // xpower-elite-black has no clean listing photo, so it keeps a workshop still.
  var photoSets = {"talos-prime": ["talos1.png", "talos3.png", "talos2.png", "talos6.png"], "frost-core": ["4_b0dcefdd-a515-4618-a1d7-5e6e752e0681.png"], "mecha-core": ["1_a0553772-45c2-46a6-8e4a-e99edfd3d7cb.jpg", "2_489b7adf-b90e-4cd7-bd66-55281be4882f.jpg", "3_d2f64156-2e18-4ab4-b4a3-889353c198f6.jpg"], "talos-core": ["talos1.png", "talos3.png", "talos2.png", "talos6.png", "talos5.png"], "kudan-elite": ["1_webp_cd803610-3404-4f55-8f4d-56bff12592e1.webp", "2_webp_46f51611-52e7-4e27-ab88-ca3c91573803.webp", "3_webp_51569ebd-93e5-41f8-bdf5-35e22c79fafe.webp", "4_webp_19d2c283-7700-4883-ab72-c6ed81b6792a.webp", "5_webp_efcf4a9f-0c3f-4b5c-8eda-aa4bb52945fa.webp"], "delta-core-black": ["db1.png", "db2.png", "db3.png", "db4.png"], "apex-core": ["1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg", "3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg", "2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg", "4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg", "5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg"], "redemption-core": ["redemption-core.webp"], "apex-prime": ["1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg", "3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg", "2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg", "4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg", "5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg"], "redemption-prime": ["redemption-prime.webp"], "talos-elite": ["talos1.png", "talos3.png", "talos2.png", "talos6.png"], "omen-prime": ["DSC07010_1.png", "DSC06972_63d94736-a8fb-4575-97ad-55e542999678.jpg", "DSC06982_8fb4aaf6-63d3-4569-92c8-bae6f8bdfec3.jpg", "DSC07032_1848529c-da3a-48e6-9de2-4b99c930020b.png", "DSC06918_82bbfbff-1a78-4a08-872c-ca540b14dfdd.jpg"], "apex-elite": ["1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg", "3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg", "2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg", "4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg", "5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg"], "delta-prime-black": ["DR1.png", "DR2.png", "DR3.png", "DR4.png", "DR5.png"], "talos-ultra": ["talos1.png", "talos3.png", "talos2.png", "talos6.png", "talos5.png"], "delta-elite-black": ["DP1.png", "DP2.png", "DP3.png", "DP4.png", "DP5.png"], "redemption-ultra": ["redemption-ultra.webp"], "omen-elite": ["DSC07010_1.png", "DSC06972_63d94736-a8fb-4575-97ad-55e542999678.jpg", "DSC06982_8fb4aaf6-63d3-4569-92c8-bae6f8bdfec3.jpg", "DSC06984_16e03338-266b-431c-8958-a493e0fe89f8.jpg", "DSC06993_c471b8d8-b30c-4aed-9faf-2389bbeeef2b.jpg"], "apex-ultra": ["1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg", "3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg", "2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg", "4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg", "5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg"], "omen-ultra": ["DSC07010.png", "DSC06972.jpg", "DSC06985.jpg", "DSC06993.jpg", "DSC06982.jpg"], "apex-titan": ["1_79c9fd9d-4b17-460b-a6b6-67113c212c27.jpg", "3_36d07a3a-d53f-48a2-bb35-4639f08e72fe.jpg", "2_85fff37e-e87f-4963-8bf8-e981289484b0.jpg", "4_ee37a169-f559-47d4-b115-2dc24e0e73a2.jpg", "5_05c10fb0-cb2f-4555-ad6c-5ca1bfeccbfc.jpg"], "creator-ws-core": ["Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png", "proartshot6_951ad6bf-d29d-451a-bfe2-4fd4c58e3f55.png", "proartshot3_2a4bd360-8361-40c6-b26f-40f586d2217a.png"], "creator-ws-pro": ["Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png", "proartshot6_951ad6bf-d29d-451a-bfe2-4fd4c58e3f55.png", "proartshot3_2a4bd360-8361-40c6-b26f-40f586d2217a.png"], "creator-ws-studio": ["Fractal_North_0502ccb2-bdc2-42d3-9944-07c1137b6505.png", "proartshot6_951ad6bf-d29d-451a-bfe2-4fd4c58e3f55.png", "proartshot3_2a4bd360-8361-40c6-b26f-40f586d2217a.png"], "cadforce-ws-core": ["Oynx_7c2796e9-1b6c-402e-b781-6a6f1e799a76.png", "proartshot3_2a4bd360-8361-40c6-b26f-40f586d2217a.png", "proart5_90929222-36ad-4be5-91dd-a703bf9fd31f.png"], "cadforce-ws-pro": ["Oynx_7c2796e9-1b6c-402e-b781-6a6f1e799a76.png", "proartshot3_2a4bd360-8361-40c6-b26f-40f586d2217a.png", "proart5_90929222-36ad-4be5-91dd-a703bf9fd31f.png"], "precision-ws-core": ["no_logo.png"], "precision-ws-pro": ["no_logo.png"], "precision-ws-studio": ["no_logo.png"]};
  var videoIds = ["talos-prime", "frost-core", "mecha-core", "redemption-prime", "delta-elite-black", "omen-elite", "apex-ultra", "cadforce-ws-core"];
  P.forEach(function (p) {
    p.still = p.img;
    p.video = videoIds.indexOf(p.id) > -1;
    var set = photoSets[p.id];
    p.photos = set ? set.map(function (f) { return { u: CDN + f + '?width=900', alt: p.name + ', listing photo', p: '50% 50%' }; }) : [p.still];
    p.img = p.photos[0];
  });
  // Ladder demo, owner photo rule (CLAUDE.md §1): true colour, no coloured RGB glow. Most gaming-PC listing photos are shot
  // with lit RGB fans (orange, purple, green, cyan), so here they're swapped for neutral workshop stills until PHOTO-01
  // delivers clean listing photos. Mecha Core and the workstations have clean studio photos and keep them.
  // Set cleanPhotos to false to show the live listing photos instead.
  var cleanPhotos = false, cleanIds = ['mecha-core', 'creator-ws-core', 'creator-ws-pro', 'creator-ws-studio', 'cadforce-ws-core', 'cadforce-ws-pro', 'precision-ws-core', 'precision-ws-pro', 'precision-ws-studio'];
  // Stills are re-centred for the Ladder's 4:3 frames: subject centre per file, zoom capped so it stays sharp.
  var centre = { 'gpu-stand.webp': '50% 56%', 'sff-lit.webp': '48% 56%', 'hero-wide.webp': '62% 52%', 'fractal-grey.webp': '50% 45%' };
  if (cleanPhotos) P.forEach(function (p) {
    if (cleanIds.indexOf(p.id) > -1) return;
    var st = p.still, c = centre[st.f];
    if (c) { var q = {}; for (var a in st) q[a] = st[a]; q.p = c; q.o = c; q.z = Math.min(st.z || 1, 1.35); st = q; }
    p.still = st;
    if (!photoSets[p.id]) { p.photos = [st]; p.img = st; return; }
    p.photos = [st, v('gpuh'), v('aio'), v('itxh')];
    p.img = st;
  });

  var themes = [
    { id: 'sakura', name: 'Sakura', price: 65, img: 'theme-pack-sakura.webp', charms: 'cat, blossom branch and pink cat',
      alt: 'Sakura theme pack: white fan grills with a cherry blossom branch, a blossom branch and a cat' },
    { id: 'roman', name: 'Roman', price: 65, img: 'theme-pack-roman.webp', charms: 'eagle statue, SPQR plaque and Colosseum',
      alt: 'Roman theme pack: V and X fan grills, an eagle statue, an SPQR plaque and the Colosseum' },
    { id: 'egypt', name: 'Egypt', price: 65, img: 'theme-pack-egypt.webp', charms: 'winged sun, Eye of Horus and pharaoh keychains',
      alt: 'Egypt theme pack: scarab and lotus fan grills, a winged sun, and Eye of Horus and pharaoh keychains' }
  ];
  var grills = {
    designs: [
      { id: 'logo', name: 'Radium Logo', f: '6_Radium_Logo' },
      { id: 'sakura', name: 'Sakura', f: '7_Sakura' },
      { id: 'hitmarker', name: 'Hitmarker', f: '2_Hitmarker' },
      { id: 'radioactive', name: 'Radioactive', f: '5_Radioactive' },
      { id: 'honeycomb', name: 'Honeycomb', f: '3_Honeycomb' },
      { id: 'roman', name: 'Roman', f: '4_Roman', only: 'white', ext: 'webp' },
      { id: 'tree', name: 'Tree of Life', f: '8_Tree_of_Life' },
      { id: 'biohazard', name: 'Biohazard', f: '1_Biohazard' }
    ],
    colours: [{ v: 'black', label: 'Black' }, { v: 'white', label: 'White' }, { v: 'colour', label: 'Multicolour' }],
    packs: [{ v: 3, price: 30, multi: 45 }, { v: 6, price: 50, multi: 75 }, { v: 9, price: 70, multi: 105 }]
  };
  function grillImg(d, colour, w) {
    var c = d.only || colour;
    return CDN + d.f + '_' + c + '.' + (d.ext || 'png') + '?width=' + (w || 200);
  }


  // Gear: real items and prices from radiumpcs.com.au (read-only, 30 Nov 2026). Photos are the store's own product
  // images, linked by URL (owner approved third-party product photos for the demo, 30 Nov 2026).
  // cat: radium | kb | mouse | mon | audio | pad. sizes: apparel only. pack: a PC add-on, links to a product page.
  var gear = [
    { id: 'grill-3', cat: 'radium', brand: 'Radium', name: 'Radium 120mm Fan Grill, 3-pack', price: 30, img: '6_Radium_Logo_black.png', fit: 1 },
    { id: 'radium-aio-360', cat: 'radium', brand: 'Radium', name: 'Radium 360mm AIO Liquid CPU Cooler', price: 79, img: '65j437j.png', fit: 1 },
    { id: 'theme-sakura', cat: 'radium', brand: 'Radium', name: 'Sakura theme pack', price: 65, img: 'theme-pack-sakura.webp', pack: 1 },
    { id: 'theme-roman', cat: 'radium', brand: 'Radium', name: 'Roman theme pack', price: 65, img: 'theme-pack-roman.webp', pack: 1 },
    { id: 'theme-egypt', cat: 'radium', brand: 'Radium', name: 'Egypt theme pack', price: 65, img: 'theme-pack-egypt.webp', pack: 1 },
    { id: 'radium-hoodie', cat: 'radium', brand: 'Radium', name: 'Radium Hoodie', price: 51.49, img: '1792566127488.jpg', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 'radium-long-sleeve', cat: 'radium', brand: 'Radium', name: 'Radium Long Sleeve Tee', price: 21.49, img: '1792566149681_afa5959d-0a92-4055-b2d7-698dc2e177db.jpg', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 'radium-tshirt', cat: 'radium', brand: 'Radium', name: 'Radium T-Shirt', price: 14.99, img: '1792566067457.jpg', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 'gb-aero-x16-grey', cat: 'laptop', brand: 'GIGABYTE', name: 'GIGABYTE AERO X16, RTX 5060, Ryzen AI 7 350, Space Gray', price: 2399, img: '2000_SAoelGE_4PUFmnG.webp' },
    { id: 'gb-aero-x16-white', cat: 'laptop', brand: 'GIGABYTE', name: 'GIGABYTE AERO X16, RTX 5060, Ryzen AI 7 350, Lunar White', price: 2399, img: 'NewProject.webp' },
    { id: 'infinity-cobra-16', cat: 'laptop', brand: 'Infinity', name: 'Infinity Cobra 16, RTX 5060, Ryzen 9 8940HX, 1 TB', price: 2699, img: 'infinity_cobra_16_180hz_wqxga_gaming_laptop_ryzen_9_8940hx_16gb_1tb_rtx5060p_w11h_ac87905_78847_1.webp' },
    { id: 'gb-a16-5070', cat: 'laptop', brand: 'GIGABYTE', name: 'GIGABYTE GAMING A16, RTX 5070, Core i7 13620H, 1 TB', price: 2499, img: '1000.webp' },
    { id: 'gb-a16-5060', cat: 'laptop', brand: 'GIGABYTE', name: 'GIGABYTE GAMING A16, RTX 5060, Ryzen 7 260', price: 1949, img: 'NewProject_f3f6815f-1fd1-4436-91a3-a2bcc88e0ed3.webp' },
    { id: 'gb-a16-5050', cat: 'laptop', brand: 'GIGABYTE', name: 'GIGABYTE GAMING A16, RTX 5050, Core i7 13620H', price: 1999, img: 'NewProject_77b0991e-dd73-4dba-a40f-62beac1d6956.webp' },
    { id: 'gb-a16-4050', cat: 'laptop', brand: 'GIGABYTE', name: 'GIGABYTE GAMING A16, RTX 4050, Core i7 13620H', price: 1899, img: '1000_snl5nU9_lQxgN6P_5bt5wWo_LfhupkD.webp' },
    { id: 'msi-mag-321cqf', cat: 'mon', brand: 'MSI', name: 'MSI MAG 321CQF E18 31.5" WQHD 180Hz Curved Monitor', price: 309, img: '1024_0vuQGEL.png' },
    { id: 'msi-mag-275qf', cat: 'mon', brand: 'MSI', name: 'MSI MAG 275QF E20 27" WQHD 200Hz Monitor', price: 219, img: '1024_faSx9FG.png' },
    { id: 'msi-mag-255f', cat: 'mon', brand: 'MSI', name: 'MSI MAG 255F X24 24.5" FHD 240Hz Monitor', price: 159, img: '1024_GegGsDo.png' },
    { id: 'nuphy-field75-he', cat: 'kb', brand: 'NuPhy', name: 'NuPhy Field75 HE V2 8K Magnetic Keyboard', price: 299, img: 'Field75_V2_HE_v3_f5f5f5.webp' },
    { id: 'lofree-flow2-84', cat: 'kb', brand: 'Lofree', name: 'Lofree Flow 2 84 Low-Profile Wireless Keyboard', price: 259, img: 'Flow284_White_PI01.png' },
    { id: 'keychron-k10-ultra', cat: 'kb', brand: 'Keychron', name: 'Keychron K10 Ultra 8K Wireless Keyboard', price: 199, img: 'Keychron-K10-Ultra-8K-Apex-Switch-Red.jpg' },
    { id: 'nuphy-node75', cat: 'kb', brand: 'NuPhy', name: 'NuPhy Node75 Low-Profile Wireless Keyboard', price: 139, img: 'imgi_36_NuPhy_Node_75_Low-Profile_Ink_Gray_v2_1080x_90aeeacf-e0ab-423d-9f7d-918960f7697f.jpg' },
    { id: 'mchose-ace68-v2', cat: 'kb', brand: 'MCHOSE', name: 'MCHOSE Ace 68 V2 8K Magnetic Keyboard', price: 119, img: 'Ace-68-V2-Translucent-Black-Royal-Steed-Magnetic-Switch_aa9109e1-7361-481a-9f92-0a8d27e72366.jpg' },
    { id: 'keychron-g4', cat: 'mouse', brand: 'Keychron', name: 'Keychron G4 8K Wireless Gaming Mouse', price: 129, img: 'Keychron_G4_Wireless_Mouse-2.jpg' },
    { id: 'mchose-l7-ultra', cat: 'mouse', brand: 'MCHOSE', name: 'MCHOSE L7 Ultra+ 8K Wireless Gaming Mouse', price: 99, img: 'mchose-official-mouse-l7-ultra-black-mchose-l7-series-ultra-lightweight-wireless-gaming-mouse-1176754739.jpg' },
    { id: 'mchose-a5-v3', cat: 'mouse', brand: 'MCHOSE', name: 'MCHOSE A5 V3 8K Wireless Gaming Mouse', price: 79, img: 'mchose-official-mouse-white-mchose-a5-v3-ultralight-8k-wireless-ergonomic-gaming-mouse-1211788600.jpg' },
    { id: 'mchose-v9-turbo', cat: 'headset', brand: 'MCHOSE', name: 'MCHOSE V9 Turbo+ Wireless Headset with Charging Dock', price: 179, img: 'mchose-official-white-gold-mchose-v9-turbo-magnetic-wireless-gaming-headset-1214637908.png' },
    { id: 'keychron-q6-he', cat: 'kb', brand: 'Keychron', name: 'Keychron Q6 HE Magnetic Keyboard', price: 399, img: 'Keychron-Q6-HE-QMK-Wireless-Custom-Keyboard-Full-Aluminum-Carbon-Black-Frame-Double-Rail-Magnetic-Nebula-Switch1.jpg' },
    { id: 'nuphy-wh80-he', cat: 'kb', brand: 'NuPhy', name: 'NuPhy WH80 HE Magnetic Keyboard', price: 349, img: 'NuPhyWH80NovaWhiteTopf5f5f5.jpg' },
    { id: 'qwertykeys-hex80', cat: 'kb', brand: 'Qwertykeys', name: 'Qwertykeys x ATK HEX80 HE Keyboard', price: 349, img: '5ced5fc08f2704fc40211ecdafde7d92.jpg' },
    { id: 'yunzii-al98-pro', cat: 'kb', brand: 'YUNZII', name: 'YUNZII AL98 Pro Aluminium Keyboard', price: 199, img: 'al98pro-main-11.jpg' },
    { id: 'voicsky-apex-75', cat: 'kb', brand: 'VOICSKY', name: 'VOICSKY Apex 75 Aluminium Keyboard', price: 149, img: 'imgi_16_VSKY-APEX-75-A-front_view-scaled.png' },
    { id: 'voicsky-atmos-87', cat: 'kb', brand: 'VOICSKY', name: 'VOICSKY Atmos 87 Wireless TKL Keyboard', price: 129, img: 'VSKY-ATMOS-87-A_front_view_copy.png' },
    { id: 'voicsky-pulse-96', cat: 'kb', brand: 'VOICSKY', name: 'VOICSKY Pulse 96 Wireless Keyboard', price: 99, img: 'VSKY-PULSE-96-A_AZURE_-_front_view.png' },
    { id: 'voicsky-echo-96', cat: 'kb', brand: 'VOICSKY', name: 'VOICSKY Echo 96 Wireless Keyboard', price: 89, img: 'imgi_27_VSKY-ECHO-96-A-black-front_view-scaled.png' },
    { id: 'wlmouse-beast-x-v2', cat: 'mouse', brand: 'WLMouse', name: 'WLMouse Beast X V2 8K Wireless Mouse', price: 269, img: 'V20914_.2.png' },
    { id: 'pwnage-trinity-cf', cat: 'mouse', brand: 'Pwnage', name: 'Pwnage Trinity CF 8K Wireless Mouse', price: 249, img: 'trinity_platinum_07_001.png' },
    { id: 'pulsar-zywoo-gen3', cat: 'mouse', brand: 'Pulsar', name: 'Pulsar ZywOo The Chosen Mouse Gen.3', price: 249, img: 'Zywoo-Gen3_Yellow_Medium_01.png' },
    { id: 'keychron-g6-he', cat: 'mouse', brand: 'Keychron', name: 'Keychron G6 HE 8K Wireless Mouse', price: 169, img: 'Keychron-G6-HE-UltraLight-Wireless-Mouse-Black-new.jpg' },
    { id: 'voicsky-cloud-s1-pro', cat: 'mouse', brand: 'VOICSKY', name: 'VOICSKY Cloud S1 Pro Wireless Mouse', price: 69, img: 'CLOUDS1PRO-DARK_4.png' },
    { id: 'fantech-yari-e', cat: 'mouse', brand: 'Fantech', name: 'Fantech YARI E Wireless Mouse with Dock', price: 49, img: 'Product_Image_Yari_E_WG14E_Black.png' },
    { id: 'fantech-tanto-e', cat: 'mouse', brand: 'Fantech', name: 'Fantech TANTO E Wireless Mouse', price: 49, img: 'Product_Image_Tanto_E_White.png' },
    { id: 'keychron-bm25', cat: 'mouse', brand: 'Keychron', name: 'Keychron BM25 Wireless Mouse', price: 35, img: 'Keychron-BM25-wireless-mouse-space-gray.jpg' },
    { id: 'msi-mpg-491cqp', cat: 'mon', brand: 'MSI', name: 'MSI MPG 491CQP 49" QD-OLED 144Hz Monitor', price: 1199, img: 'mpg_491cqp_qd-oled-01.png' },
    { id: 'msi-mag-271kpd7', cat: 'mon', brand: 'MSI', name: 'MSI MAG 271KPD7 27" 5K Dual-Mode Monitor', price: 789, img: 'product_1780910696136cf309731d9ab2047c301efba63caf.webp' },
    { id: 'maono-pd200w', cat: 'audio', brand: 'MAONO', name: 'MAONO PD200W Hybrid Podcast Microphone', price: 179, img: 'PD200W_BA37.webp' },
    { id: 'maono-pd200xs', cat: 'audio', brand: 'MAONO', name: 'MAONO PD200XS USB/XLR Microphone with Arm', price: 129, img: 'PD200XS_XLR_USB_Microphone_white.png' },
    { id: 'moondrop-lan-ii-pop', cat: 'audio', brand: 'MOONDROP', name: 'MOONDROP LAN II POP In-Ear Monitors', price: 99, img: '6a2fad684695e50bce678b20_LANII.jpg' },
    { id: 'mchose-v9-pro', cat: 'headset', brand: 'MCHOSE', name: 'MCHOSE V9 Pro Wireless Gaming Headset', price: 79, img: 'mchose-official-headphones-mchose-v9-series-wireless-gaming-headset-1242801647.jpg' },
    { id: 'moondrop-pudding', cat: 'audio', brand: 'MOONDROP', name: 'MOONDROP Pudding ANC Wireless Earbuds', price: 79, img: '6a2fb08813d7140173c5c267_PUDDING.jpg' },
    { id: 'fantech-carbon-pro', cat: 'headset', brand: 'Fantech', name: 'Fantech CARBON PRO Wireless Headset', price: 59, img: 'WHG06_3_75a0c86b-e7dc-4f39-a13b-c94b3ea33acd.png' },
    { id: 'fantech-alto-71', cat: 'headset', brand: 'Fantech', name: 'Fantech ALTO 7.1 Gaming Headset', price: 59, img: 'ProductImage_Alto7.1.webp' },
    { id: 'moondrop-nice-buds', cat: 'audio', brand: 'MOONDROP', name: 'MOONDROP Nice Buds! Wired Earbuds', price: 19, img: '694ce4623fcbc5e7930e96eb_nicebuds.jpg' },
    { id: 'varmilo-xl-mat', cat: 'pad', brand: 'Varmilo', name: 'Varmilo XL Desk Mat 900 x 400 mm', price: 39, img: 'imgi_95_logo_2aeb25ff-134e-4f08-a248-f86ab6185692.png' },
    { id: 'yunzii-cat-mat', cat: 'pad', brand: 'YUNZII', name: 'YUNZII Keynovo Cat Desk Mat 900 x 400 mm', price: 35, img: '1_36ece5c2-45a8-4aea-9207-dcfdb18edb71.jpg' },
    { id: 'yunzii-kitten-mat', cat: 'pad', brand: 'YUNZII', name: 'YUNZII Cartoon Kitten Desk Mat 800 x 300 mm', price: 35, img: '1_a674fae6-8d5d-4ab9-99bd-170298195ddb.jpg' },
    { id: 'fantech-mp903', cat: 'pad', brand: 'Fantech', name: 'Fantech AGILE MP903 Gaming Desk Mat', price: 19, img: 'b7e01c59.png' }
  ];
  var gearCats = [['laptop', 'Laptops'], ['mon', 'Monitors'], ['kb', 'Keyboards'], ['mouse', 'Mice'], ['headset', 'Headsets'], ['audio', 'Audio'], ['pad', 'Desk mats'], ['radium', 'Radium-made']];

  // Sales mode: one campaign a staff member switches on. Illustrative offer; no countdown, no "was" price.
  var campaign = {
    on: true,
    text: 'Free fan-grill 3-pack with every gaming PC',
    short: 'Free fan-grill 3-pack',
    img: CDN + '6_Radium_Logo_black.png?width=160',
    link: 'deals.html'
  };

  return { gear: gear, gearCats: gearCats, stills: S, products: P, games: games, uses: uses, up: up, memOpts: memOpts, themes: themes, grills: grills, grillImg: grillImg, cdn: CDN, campaign: campaign };
})();
