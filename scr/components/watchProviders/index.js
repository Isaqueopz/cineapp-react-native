import React from 'react';
import { View, Image, FlatList } from 'react-native';
import { useAtom } from 'jotai';
import atoms from '../../atoms';
import { Title, Paragraph } from '../text';

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w92';

function ProviderRow({ label, providers }) {
  if (!providers?.length) return null;

  const sorted = [...providers].sort((a, b) => a.display_priority - b.display_priority);

  return (
    <View style={{ marginBottom: 14 }}>
      <Paragraph className="text-xs mb-2" style={{ color: '#9C9C9C' }}>
        {label}
      </Paragraph>
      <FlatList
        horizontal
        data={sorted}
        keyExtractor={(p) => String(p.provider_id)}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
        renderItem={({ item }) => (
          <View style={{ alignItems: 'center', width: 52 }}>
            <Image
              source={{ uri: `${IMAGE_BASE}${item.logo_path}` }}
              style={{ width: 44, height: 44, borderRadius: 10 }}
              resizeMode="cover"
            />
            <Paragraph
              numberOfLines={2}
              className="text-xs mt-1"
              style={{ textAlign: 'center', fontSize: 9, color: '#9C9C9C' }}
            >
              {item.provider_name}
            </Paragraph>
          </View>
        )}
      />
    </View>
  );
}

function WatchProviders() {
  const [providers] = useAtom(atoms.movieWatchProviders);

  const hasAny =
    providers?.flatrate?.length || providers?.rent?.length || providers?.buy?.length;

  return (
    <View style={{ marginTop: 24 }}>
      <Title className="text-base mb-3">Onde Assistir</Title>

      {!providers ? null : !hasAny ? (
        <Paragraph style={{ color: '#9C9C9C', fontSize: 13 }}>
          Indisponível em streaming no Brasil no momento.
        </Paragraph>
      ) : (
        <>
          <ProviderRow label="Streaming" providers={providers.flatrate} />
          <ProviderRow label="Aluguel" providers={providers.rent} />
          <ProviderRow label="Compra" providers={providers.buy} />
        </>
      )}
    </View>
  );
}

export default WatchProviders;
