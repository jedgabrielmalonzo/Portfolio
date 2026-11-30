"use client";

import { useEffect, useRef } from "react";
import {
  playClickSound,
  playHoverSound,
  playTypingSound,
  unlockAudio,
} from "@/lib/sound-effects";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input[type="submit"], [data-sound="hover"], [data-sound="click"]';

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input[type="submit"], [data-sound="click"]';

const NON_TEXT_INPUT_TYPES = new Set([
  "button",
  "checkbox",
  "color",
  "file",
  "hidden",
  "image",
  "radio",
  "range",
  "reset",
  "submit",
]);

const IGNORED_KEYS = new Set([
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
  "NumLock",
  "ScrollLock",
  "Escape",
  "Tab",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "PageUp",
  "PageDown",
  "Insert",
]);

function isElementDisabled(el: Element): boolean {
  return Boolean(
    el.closest('[disabled], [aria-disabled="true"]')
  );
}

function isTextEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target instanceof HTMLTextAreaElement) {
    return !target.disabled && !target.readOnly;
  }
  if (target instanceof HTMLInputElement) {
    const type = (target.type || "text").toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(type) && !target.disabled && !target.readOnly;
  }
  return target.isContentEditable;
}

export function SoundEffectsProvider() {
  const lastHoveredRef = useRef<Element | null>(null);

  useEffect(() => {
    const onPointerDown = () => {
      unlockAudio();
    };

    const onClick = (event: MouseEvent) => {
      unlockAudio();
      const target = event.target;
      if (!(target instanceof Element)) return;
      const clickable = target.closest(CLICKABLE_SELECTOR);
      if (!clickable || isElementDisabled(clickable)) return;
      playClickSound();
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest(INTERACTIVE_SELECTOR);
      if (!interactive || isElementDisabled(interactive)) return;

      if (lastHoveredRef.current === interactive) return;
      if (
        event.relatedTarget instanceof Node &&
        interactive.contains(event.relatedTarget)
      ) {
        return;
      }

      lastHoveredRef.current = interactive;
      playHoverSound();
    };

    const onMouseOut = (event: MouseEvent) => {
      const current = lastHoveredRef.current;
      if (!current) return;
      if (
        event.relatedTarget instanceof Node &&
        current.contains(event.relatedTarget)
      ) {
        return;
      }
      lastHoveredRef.current = null;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      unlockAudio();
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (IGNORED_KEYS.has(event.key)) return;
      if (!isTextEditableTarget(event.target)) return;
      playTypingSound(event.key);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("mouseover", onMouseOver, true);
    document.addEventListener("mouseout", onMouseOut, true);
    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("mouseover", onMouseOver, true);
      document.removeEventListener("mouseout", onMouseOut, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, []);

  return null;
}
