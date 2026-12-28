import React from "react";
import { createUseStyles } from "react-jss";

import MultiToggleItem, { type MultiToggleItemProps } from "./MultiToggleItem";

const useStyles = createUseStyles({
  container:{
    display:"inline-grid",
    background:"rgba(0,0,0,0.45)",
    borderRadius:"20px",
    height:"34px"
  }
});

type MultiToggleChild = React.ReactElement<
  MultiToggleItemProps,
  typeof MultiToggleItem
>;

function isMultiToggleItemElement(
  child: React.ReactNode
): child is MultiToggleChild {
  return React.isValidElement(child) && child.type === MultiToggleItem;
}

interface MultiToggleProps {
  children: MultiToggleChild | MultiToggleChild[];
  selectedValue: unknown;
  onChange: (value: unknown) => void;
}

const MultiToggle = ({ children, selectedValue, onChange }: MultiToggleProps) => {

  const classes = useStyles();

  const childrenWithProps = React.Children.map(children, child => {
    if (!isMultiToggleItemElement(child)) {
      return child;
    }
    return React.cloneElement(child, {
      selectedValue,
      onSelect: onChange,
    });
  });

  const childCount = React.Children.count(childrenWithProps);

  return(
    <div className={classes.container} style={{gridTemplateColumns:`repeat(${childCount}, 34px)`}}>
      {childrenWithProps}
    </div>
  );
};

MultiToggle.Toggle = MultiToggleItem;

export default MultiToggle;