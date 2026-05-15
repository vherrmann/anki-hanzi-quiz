import HanziWriter, { type CharDataLoaderFn } from "hanzi-writer";

export const createButton = (
  id: string,
  innerHTML: string,
  onclick: ((this: GlobalEventHandlers, ev: PointerEvent) => any) | null,
) => {
  const button = document.createElement("button");
  button.className = "quizButton";
  button.id = id;
  button.innerHTML = innerHTML;
  button.onclick = onclick;
  return button;
};

export const removeFadeOut = (el: SVGPathElement, speed: number) => {
  el.style.transition = `opacity ${speed}ms linear`;
  el.style.opacity = "0";
  setTimeout(() => el.remove(), speed);
};

export async function hanziCharExistsP(
  c: string,
  charDataLoader?: CharDataLoaderFn,
) {
  let existsp = null;
  await HanziWriter.loadCharacterData(c, {
    onLoadCharDataSuccess: () => (existsp = true),
    onLoadCharDataError: () => (existsp = false),
    // apparently HanziWriter does not check if a specified charDataloader is undefined or not
    ...(charDataLoader !== undefined && { charDataLoader }),
  });
  if (existsp == null) {
    throw Error(`existsp is not allowed to be none anymore.`);
  }
  return existsp;
}
