import {Children, isValidElement} from 'react';
import {motion} from 'framer-motion';
import {scrollRevealProps} from '../data/scrollReveal.js';

export default function DemoPageScrollReveal({children}) {
  return Children.map(children, (child) => {
    if (!isValidElement(child) || child.type !== 'section') return child;

    return (
      <motion.section {...child.props} {...scrollRevealProps}>
        {child.props.children}
      </motion.section>
    );
  });
}
