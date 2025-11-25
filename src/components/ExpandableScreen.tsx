"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Send, Star, StarIcon } from "lucide-react";

interface ExpandableScreenContextType {
  isExpanded: boolean;
  expand: () => void;
  collapse: () => void;
  layoutId: string;
  triggerRadius: string;
  contentRadius: string;
  animationDuration: number;
}

const ExpandableScreenContext = React.createContext<ExpandableScreenContextType | null>(null);

function useExpandableScreen() {
  const context = React.useContext(ExpandableScreenContext);
  if (!context) {
    throw new Error("useExpandableScreen must be used within an ExpandableScreen");
  }
  return context;
}

interface ExpandableScreenProps {
  children: React.ReactNode;
  layoutId?: string;
  triggerRadius?: string;
  contentRadius?: string;
  animationDuration?: number;
  defaultExpanded?: boolean;
  onExpandChange?: (expanded: boolean) => void;
  lockScroll?: boolean;
}

function ExpandableScreen({
  children,
  layoutId = "expandable-card",
  triggerRadius = "100px",
  contentRadius = "24px",
  animationDuration = 0.3,
  defaultExpanded = false,
  onExpandChange,
  lockScroll = true,
}: ExpandableScreenProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);

  React.useEffect(() => {
    if (lockScroll) {
      if (isExpanded) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isExpanded, lockScroll]);

  const expand = React.useCallback(() => {
    setIsExpanded(true);
    onExpandChange?.(true);
  }, [onExpandChange]);

  const collapse = React.useCallback(() => {
    setIsExpanded(false);
    onExpandChange?.(false);
  }, [onExpandChange]);

  const contextValue = React.useMemo(
    () => ({
      isExpanded,
      expand,
      collapse,
      layoutId,
      triggerRadius,
      contentRadius,
      animationDuration,
    }),
    [isExpanded, layoutId, triggerRadius, contentRadius, animationDuration]
  );

  return (
    <ExpandableScreenContext.Provider value={contextValue}>
      <AnimatePresence mode="wait">
        {children}
      </AnimatePresence>
    </ExpandableScreenContext.Provider>
  );
}

interface ExpandableScreenTriggerProps {
  children: React.ReactNode;
  className?: string;
}

function ExpandableScreenTrigger({ children, className }: ExpandableScreenTriggerProps) {
  const { expand, layoutId, triggerRadius } = useExpandableScreen();

  return (
    <motion.div
      layoutId={layoutId}
      style={{ borderRadius: triggerRadius }}
      className={className}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={expand}
    >
      {children}
    </motion.div>
  );
}

interface ExpandableScreenContentProps {
  children: React.ReactNode;
  className?: string;
  showCloseButton?: boolean;
  closeButtonClassName?: string;
}

function ExpandableScreenContent({
  children,
  className,
  showCloseButton = true,
  closeButtonClassName,
}: ExpandableScreenContentProps) {
  const { isExpanded, collapse, layoutId, contentRadius, animationDuration } = useExpandableScreen();

  if (!isExpanded) return null;

  return (
    <motion.div
      layoutId={layoutId}
      style={{ borderRadius: contentRadius }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: animationDuration }}
    >
      {/* Fondo oscuro */}
      <motion.div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: animationDuration }}
        onClick={collapse}
      />

      {/* Contenido */}
      <motion.div
        layout
        className="relative w-full max-w-md bg-background rounded-2xl shadow-2xl overflow-hidden"
        style={{ borderRadius: contentRadius }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{
          duration: animationDuration,
          ease: "easeInOut"
        }}
      >
        {showCloseButton && (
          <button
            onClick={collapse}
            className={`absolute top-4 right-4 z-10 p-2 rounded-full bg-muted hover:bg-muted/80 transition-all ${closeButtonClassName}`}
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        )}

        {children}
      </motion.div>
    </motion.div>
  );
}

interface ExpandableScreenBackgroundProps {
  trigger?: React.ReactNode;
  content?: React.ReactNode;
  className?: string;
}

function ExpandableScreenBackground({ trigger, content, className }: ExpandableScreenBackgroundProps) {
  const { isExpanded } = useExpandableScreen();

  return (
    <div className={className}>
      {isExpanded ? content : trigger}
    </div>
  );
}

export {
  ExpandableScreen,
  ExpandableScreenTrigger,
  ExpandableScreenContent,
  ExpandableScreenBackground,
  useExpandableScreen,
};