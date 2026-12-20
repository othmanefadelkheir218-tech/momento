// ── Hero frames v1 (previous video: the chefs, then the Spéculoos cup tips and the cream drips) ──
// Not live. To switch back to it, set HERO_FRAMES_VERSION = "v1" in ./index.ts.
// Files: /public/hero-frames/frame_000000.webp … frame_000360.webp (WebP q82 copies of the original
// JPEGs; the JPEGs are in /archive/heroSection, not served).
import type { HeroFrameSet } from "./types";

export const HERO_FRAMES_V1: HeroFrameSet = {
    folder: "/hero-frames",
    count: 361,
    width: 1928,
    height: 1072,
    // a dark strip ~40px wide on the right edge looks like a border once the picture is framed: never drawn
    trimRight: 44,
    // tiny (32×18) blurred copy of frame 0, shown while the real frame 0 loads
    blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAASACADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwA0RVe3AeTcqlggxtIOOuav20drFfSLJZhpCM72weDnoO/vWXp7SeUywXCBWxglSQTj9KlN1ercggRukMnDZGQPTHauWUtLI9KMNbs1EEM9yXJiYbcrIBg/TbWPqdraz2hkgU71bOeOmPSpEjvo5YvL2Iit8yeuamv7e5g05RK4XJO/K4B9ADUJ67jaVthdDUDTGwB99/5VNd/LNGy8E5yR3oookVEyZZZSTmRz16say3uJ2RkaaQqCcAscCiinEUj/2Q==",
    // zooms in so the chefs' faces (frames 31 → ~213) stay out of the picture
    cameraDesktop: {
        inStart: 0, // start right away, so the move is long and gentle
        inEnd: 31, // fully zoomed by the first face frame
        outStart: 200,
        outEnd: 265, // the video's own camera has moved down by now
        zoom: 1.6, // the top ~37% of the frame is off screen
        focusX: 0.6, // the tipping Spéculoos cup stays in the centre
        focusY: 1,
    },
};
