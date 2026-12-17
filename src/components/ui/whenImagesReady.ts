// Resolves once every picture inside `el` has finished downloading (or failed), so an entrance
// animation never fades in an empty frame. `maxWait`: never hold the content longer than this
// (very slow connection): it then shows anyway, and the picture appears when it arrives.

export function whenImagesReady(el: HTMLElement, maxWait = 8000): Promise<void> {
    const pending = Array.from(el.querySelectorAll("img")).filter((img) => !img.complete);
    if (pending.length === 0) return Promise.resolve();

    return new Promise((resolve) => {
        let left = pending.length;
        const timer = window.setTimeout(resolve, maxWait);
        const done = () => {
            left -= 1;
            if (left === 0) {
                window.clearTimeout(timer);
                resolve();
            }
        };
        pending.forEach((img) => {
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
        });
    });
}
