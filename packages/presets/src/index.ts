export const categoryPresets = {
  luxury_fashion: {
    label: "Luxury fashion",
    headline: "A Quiet Language of Fabric",
    audience: "design-aware buyers looking for texture, craft, and scarcity",
    emotion: "calm desire with tactile warmth",
    positioning: "an editorial collection launch shaped like a cinematic object study",
    storyAngle: "fabric becomes the narrator, moving from raw material into finished presence"
  },
  ai_startup: {
    label: "AI startup",
    headline: "Intelligence With A Physical Pulse",
    audience: "founders, operators, and technical buyers evaluating a serious AI platform",
    emotion: "clarity, control, and forward motion",
    positioning: "a high-trust AI product reveal with abstract 3D intelligence cues",
    storyAngle: "an invisible system gains shape as the user moves through the page"
  },
  product_launch: {
    label: "Product launch",
    headline: "The Object Takes The Room",
    audience: "buyers comparing a new product against ordinary alternatives",
    emotion: "precision, curiosity, and anticipation",
    positioning: "a controlled product reveal with camera-led storytelling",
    storyAngle: "the product is discovered in layers through motion, detail, and proof"
  },
  agency_portfolio: {
    label: "Agency portfolio",
    headline: "Work That Moves Before It Speaks",
    audience: "brands looking for an unusually capable creative technology partner",
    emotion: "confidence, surprise, and visual intelligence",
    positioning: "a portfolio system built around motion, craft, and interaction",
    storyAngle: "selected work becomes an interactive proof of taste and technical range"
  },
  experimental_story: {
    label: "Experimental story",
    headline: "A Story You Can Disturb",
    audience: "curious visitors drawn to atmosphere, narrative, and interaction",
    emotion: "mystery, play, and discovery",
    positioning: "a compact interactive narrative with cinematic section beats",
    storyAngle: "each interaction changes the scene and unlocks the next story fragment"
  }
} as const;

export const scenePresets = {
  fabric_wave: {
    object: "layered textile form",
    camera: "slow diagonal dolly with close material passes",
    lighting: "soft side light with warm specular edges",
    fallback: "poster frame with animated gradient texture"
  },
  floating_object: {
    object: "abstract intelligence object",
    camera: "centered orbit with subtle pointer influence",
    lighting: "clean studio light with crisp rim highlights",
    fallback: "static hero render with depth shadows"
  },
  product_orbit: {
    object: "premium launch object",
    camera: "orbit, stop, detail reveal",
    lighting: "controlled product studio lighting",
    fallback: "responsive product still with parallax"
  },
  particle_field: {
    object: "reactive data field",
    camera: "wide drift into clustered detail",
    lighting: "thin highlight lines and depth haze",
    fallback: "animated SVG-free particle canvas"
  },
  abstract_tunnel: {
    object: "cinematic tunnel",
    camera: "forward movement through abstract sections",
    lighting: "alternating bands of contrast and color",
    fallback: "section-based still frames"
  }
} as const;

export const motionPresets = {
  slow_cinematic_reveal: {
    load: "fade from material detail into full scene",
    scroll: "text and camera move at different speeds",
    hover: "subtle object tilt and highlight",
    reducedMotion: "single fade with no camera movement"
  },
  scroll_camera_dolly: {
    load: "scene resolves from close camera position",
    scroll: "camera dollies toward story beats",
    hover: "labels sharpen on hover",
    reducedMotion: "static scene with section fades"
  },
  object_transform: {
    load: "object assembles from fragments",
    scroll: "object transforms between section states",
    hover: "surface detail reveals",
    reducedMotion: "object states switch without interpolation"
  },
  text_mask_reveal: {
    load: "headline reveals through a mask",
    scroll: "copy appears as the scene clears",
    hover: "word-level highlight",
    reducedMotion: "plain text reveal"
  },
  drag_to_explore: {
    load: "object enters ready for interaction",
    scroll: "sections pause for exploration",
    hover: "cursor changes object orientation",
    reducedMotion: "manual controls remain without auto motion"
  }
} as const;

export const defaultPalette = {
  background: "#f5f7f4",
  foreground: "#171a18",
  primary: "#006d77",
  secondary: "#cfe5df",
  accent: "#c34b36",
  highlight: "#a8d84f"
};

