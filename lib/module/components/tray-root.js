"use strict";

import * as React from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { COMPONENT_NAMES, NO_ORIGIN_TAG, TRAY_DEFAULTS } from "../constants/index.js";
import { TrayContext } from "../context/index.js";
import { useControllableState } from "../hooks/index.js";
import { initialNavigation, navigate, resolveAnimation } from "../utils/index.js";
import { jsx as _jsx } from "react/jsx-runtime";
const TrayRoot = ({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  view: viewProp,
  defaultView,
  onViewChange,
  resetOnClose = true,
  transition = TRAY_DEFAULTS.TRANSITION,
  duration = TRAY_DEFAULTS.DURATION,
  animation
}) => {
  const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);
  const [registeredView, setRegisteredView] = useState();
  const initialView = defaultView ?? viewProp ?? registeredView;
  const [navigation, setNavigation] = useState(() => initialNavigation(initialView));
  const top = navigation.history[navigation.history.length - 1];
  if (viewProp !== undefined && viewProp !== top) {
    setNavigation(navigate(navigation, viewProp));
  } else if (top === undefined && initialView !== undefined) {
    setNavigation(initialNavigation(initialView));
  }
  const view = viewProp ?? top;
  const isViewControlled = viewProp !== undefined;
  const onViewChangeRef = useRef(onViewChange);
  onViewChangeRef.current = onViewChange;
  const setView = useCallback(next => {
    setNavigation(current => navigate(current, next));
    onViewChangeRef.current?.(next);
  }, []);
  const goBack = useCallback(() => {
    const previous = navigation.history[navigation.history.length - 2];
    if (previous !== undefined) {
      setView(previous);
    }
  }, [navigation, setView]);
  const registerDefaultView = useCallback(name => {
    setRegisteredView(current => current ?? name);
  }, []);
  const [originTag, setOriginTag] = useState(NO_ORIGIN_TAG);
  const [fullScreenRequested, setFullScreen] = useState(false);
  const [fullScreenViews, setFullScreenViews] = useState([]);
  const registerFullScreenViews = useCallback(names => {
    setFullScreenViews(current => current.join('\n') === names.join('\n') ? current : names);
  }, []);
  const fullScreen = fullScreenRequested || view !== undefined && fullScreenViews.includes(view);
  const onDidClose = useCallback(() => {
    setOriginTag(NO_ORIGIN_TAG);
    setFullScreen(false);
    if (!resetOnClose || initialView === undefined) {
      return;
    }
    setNavigation(initialNavigation(initialView));
    if (isViewControlled && viewProp !== initialView) {
      onViewChangeRef.current?.(initialView);
    }
  }, [resetOnClose, initialView, isViewControlled, viewProp]);
  const close = useCallback(() => setOpen(false), [setOpen]);
  const animationKey = JSON.stringify(animation ?? null);
  const springs = useMemo(() => resolveAnimation(JSON.parse(animationKey) ?? undefined, duration), [animationKey, duration]);
  const value = useMemo(() => ({
    open,
    setOpen,
    close,
    view,
    setView,
    goBack,
    canGoBack: navigation.history.length > 1,
    direction: navigation.direction,
    fullScreen,
    setFullScreen,
    transition,
    duration,
    springs,
    registerDefaultView,
    registerFullScreenViews,
    onDidClose,
    originTag,
    setOriginTag
  }), [open, setOpen, close, view, setView, goBack, navigation, fullScreen, transition, duration, springs, registerDefaultView, registerFullScreenViews, onDidClose, originTag]);
  return /*#__PURE__*/_jsx(TrayContext.Provider, {
    value: value,
    children: children
  });
};
TrayRoot.displayName = COMPONENT_NAMES.ROOT;
export { TrayRoot };
//# sourceMappingURL=tray-root.js.map