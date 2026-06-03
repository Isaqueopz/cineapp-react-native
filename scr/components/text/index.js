import React from 'react';
import { Text as NativeText } from 'react-native';

function Text({className = '', style, ...props}) {
  return (
    <NativeText
      className={`text-white text-xs ${className}`}
      style={style}
      {...props}
    />
  );
}

export function Title({className = '', style, ...props}) {
  return (
    <NativeText
      className={`text-white text-sm font-bold ${className}`}
      style={[{fontFamily: 'Mulish-SemiBold'}, style]}
      {...props}
    />
  );
}

export function TitleSecondary({className = '', style, ...props}) {
  return (
    <NativeText
      className={`text-white text-xl font-bold ${className}`}
      style={[{fontFamily: 'Merriweather-Bold'}, style]}
      {...props}
    />
  );
}

export function Paragraph({className = '', style, ...props}) {
  return (
    <NativeText
      className={`text-muted text-xs ${className}`}
      style={[{fontFamily: 'Mulish-Regular'}, style]}
      {...props}
    />
  );
}

export default Text;
