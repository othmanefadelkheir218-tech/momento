// ── Hero frames v3 (live on desktop: the two chefs in the winter kitchen, then the Spéculoos cream swirl) ──
// Files: /public/hero-frames-v3/frame_000000.webp … frame_000192.webp
// WebP q85 copies of the delivered PNGs frame_0001 … frame_0193 (17 MB instead of 421 MB; the PNGs
// were not kept). File frame_000000 = frame_0001.png.
import type { HeroFrameSet } from "./types";

export const HERO_FRAMES_V3: HeroFrameSet = {
    folder: "/hero-frames-v3",
    count: 193,
    width: 1920,
    height: 1080,
    trimRight: 0, // clean edges, nothing to hide
    // tiny (32×18) blurred copy of frame 0, shown while the real frame 0 loads
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAASACADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwB7QpJajy4wTt6etW7XUTbabh4PJQdSvasYreAEwzbnI4GMYqxFLfXNlJbyqm9veuCrNykmtj0qVNRg7l21aCaV5GIYEZDY5qh5kMtw8kFvlkPVqovaapbyxmORAi8EA9a0VsZ4tPuJZWw55G2smnJPU05lG2hawAxx6VmO7K8mGI+hooqphAzJ5pcH94//AH0aotcT+XIPOkx6bjRRVR2Jluf/2Q==",
    // No camera move: the whole scene is meant to be seen.
    cameraDesktop: { inStart: 0, inEnd: 0, outStart: 0, outEnd: 0, zoom: 1, focusX: 0.5, focusY: 0.5 },
};
