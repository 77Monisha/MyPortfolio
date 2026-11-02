'use client';;
import * as React from 'react';
import { motion, isMotionComponent } from 'motion/react';
import { cn } from '@/lib/utils';

function mergeRefs(...refs) {
  return (node) => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === 'function') {
        ref(node);
      } else {
        (ref).current = node;
      }
    });
  };
}

function mergeProps(childProps, slotProps) {
  const merged = { ...childProps, ...slotProps };

  if (childProps.className || slotProps.className) {
    merged.className = cn(childProps.className, slotProps.className);
  }

  if (childProps.style || slotProps.style) {
    merged.style = {
      ...(childProps.style),
      ...(slotProps.style),
    };
  }

  return merged;
}

// motion.create() returns a new component type each call. Creating it during
// render (even inside useMemo, which React may discard) would remount the
// child and reset its state, so cache one motion component per element type.
const motionComponents = new Map();

function getMotionComponent(type) {
  if (typeof type === 'object' && type !== null && isMotionComponent(type)) {
    return type;
  }
  let component = motionComponents.get(type);
  if (!component) {
    component = motion.create(type);
    motionComponents.set(type, component);
  }
  return component;
}

function Slot(
  {
    children,
    ref,
    ...props
  }
) {
  if (!React.isValidElement(children)) return null;

  const Base = getMotionComponent(children.type);

  const { ref: childRef, ...childProps } = children.props;

  const mergedProps = mergeProps(childProps, props);

  // Base comes from the module-level cache above, so it is the same component
  // on every render; the rule can't see through the cache.
  // eslint-disable-next-line react-hooks/static-components
  return (<Base {...mergedProps} ref={mergeRefs(childRef, ref)} />);
}

export { Slot };
