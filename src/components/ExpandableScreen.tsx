"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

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
        // Guardar la posición actual del scroll para evitar saltos en iOS
        const scrollY = window.scrollY;
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
      } else {
        // Restaurar scroll
        const scrollY = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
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
      className={`fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: animationDuration }}
    >
      {/* Fondo oscuro */}
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={collapse}
      />

      {/* Contenido - Bottom Sheet en móvil, Modal centrado en desktop */}
      <motion.div
        layoutId={layoutId}
        className="relative w-full max-w-md bg-background rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85dvh] sm:max-h-[85vh]"
        style={{ borderRadius: contentRadius }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300
        }}
      >
        {showCloseButton && (
          <button
            onClick={collapse}
            className={`absolute top-4 right-4 z-20 p-2 rounded-full bg-muted/50 hover:bg-muted transition-all ${closeButtonClassName}`}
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
