import React from 'react';
import cn from 'classnames';

import { SearchIconSVG, XSmallIconSVG } from '../../assets/Icons';

interface InputProps extends React.ComponentPropsWithoutRef<'input'> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (props, forwardRef) => {
    const { className, ...restProps } = props;
    return (
      <div className="kb-input-container">
        <div className="kb-search-input-container">
          <SearchIconSVG />
          <input className={cn(className)} ref={forwardRef} {...restProps} />
        </div>

        <div className="kb-icon-container">
          <div className="kb-icon-wrapper">
            <XSmallIconSVG />
          </div>

          <div className="kb-icon-wrapper">
            <span>K</span>
          </div>
        </div>
      </div>
    );
  }
);

export { Input };
