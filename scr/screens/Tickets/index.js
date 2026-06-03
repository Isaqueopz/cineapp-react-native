import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { MapPin } from 'lucide-react-native';

import useCinepolis from '../../hooks/useCinepolis';
import { TitleSecondary, Paragraph } from '../../components/text';
import CitySelector from './components/CitySelector';
import TheaterCard from './components/TheaterCard';
import SessionCard from './components/SessionCard';
import TicketConfirmation from './components/TicketConfirmation';

function Tickets() {
  const { cities, theaters, currentSessions, loading, getCities, getTheatersByCity, getSessionsByTheater } =
    useCinepolis();

  const [selectedCityId, setSelectedCityId] = useState(null);
  const [selectedCityName, setSelectedCityName] = useState(null);
  const [selectedTheaterId, setSelectedTheaterId] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    getCities();
  }, []);

  const handleSelectCity = (city) => {
    setSelectedCityId(city.id);
    setSelectedCityName(city.name);
    setSelectedTheaterId(null);
    getTheatersByCity(city.id);
  };

  const handleSelectTheater = (theater) => {
    setSelectedTheaterId(theater.id);
    getSessionsByTheater(theater.id);
  };

  const handleSelectHour = (movieName, hour) => {
    setConfirmation({ movieName, hour, theaterName: currentSessions?.name });
  };

  const renderContent = () => {
    if (!selectedCityId) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <MapPin size={44} color="rgba(255,255,255,0.1)" />
          <Paragraph style={{ fontSize: 14 }}>Selecione uma cidade acima</Paragraph>
        </View>
      );
    }

    if (loading) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#6C63FF" />
        </View>
      );
    }

    if (!selectedTheaterId) {
      return (
        <FlatList
          data={theaters}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TheaterCard
              theater={item}
              selected={selectedTheaterId === item.id}
              onPress={handleSelectTheater}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      );
    }

    if (!currentSessions) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#6C63FF" />
        </View>
      );
    }

    return (
      <FlatList
        data={currentSessions.sessions}
        keyExtractor={(_, index) => String(index)}
        ListHeaderComponent={
          <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
            <FlatList
              data={theaters}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TheaterCard
                  theater={item}
                  selected={selectedTheaterId === item.id}
                  onPress={handleSelectTheater}
                />
              )}
              scrollEnabled={false}
            />
            <Paragraph style={{ fontSize: 12, marginTop: 8, marginBottom: 4, paddingHorizontal: 0 }}>
              Sessões em {currentSessions.name}
            </Paragraph>
          </View>
        }
        renderItem={({ item }) => (
          <SessionCard session={item} onSelectHour={handleSelectHour} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <View style={{ paddingHorizontal: 20, paddingVertical: 16 }}>
        <TitleSecondary className="text-2xl">Ingressos</TitleSecondary>
      </View>

      <CitySelector
        cities={cities}
        selectedCityId={selectedCityId}
        onSelectCity={handleSelectCity}
      />

      <View style={{ flex: 1 }}>{renderContent()}</View>

      {confirmation && (
        <TicketConfirmation
          visible
          movieName={confirmation.movieName}
          hour={confirmation.hour}
          theaterName={confirmation.theaterName}
          cityName={selectedCityName}
          onClose={() => setConfirmation(null)}
        />
      )}
    </SafeAreaView>
  );
}

export default Tickets;
