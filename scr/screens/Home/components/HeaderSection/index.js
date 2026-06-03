import React from 'react';
import { View } from 'react-native';
import { TitleSecondary } from '../../../../components/text';

function HeaderSection({ title }) {
  return (
    <View style={{ paddingHorizontal: 20, marginTop: 24, marginBottom: 14 }}>
      <TitleSecondary>{title}</TitleSecondary>
    </View>
  );
}

export default HeaderSection;
