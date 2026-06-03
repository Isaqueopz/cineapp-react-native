import React from 'react';
import { FlatList, SafeAreaView, View } from 'react-native';
import { Ticket } from 'lucide-react-native';
import { Paragraph, Title, TitleSecondary } from '../../components/text';
import useTickets from '../../hooks/useTickets';

function formatDate(isoString) {
  const date = new Date(isoString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function isFutureSession(sessionDate) {
  if (!sessionDate) return false;
  return new Date(sessionDate) > new Date();
}

function StatusBadge({ sessionDate }) {
  const future = isFutureSession(sessionDate);
  return (
    <View
      style={{
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 100,
        backgroundColor: future ? 'rgba(108,99,255,0.18)' : 'rgba(156,156,156,0.15)',
        borderWidth: 1,
        borderColor: future ? 'rgba(108,99,255,0.4)' : 'rgba(156,156,156,0.25)',
      }}
    >
      <Paragraph
        style={{
          fontSize: 11,
          color: future ? '#6C63FF' : '#9C9C9C',
          fontFamily: 'Mulish-SemiBold',
        }}
      >
        {future ? 'Futuro' : 'Passado'}
      </Paragraph>
    </View>
  );
}

function TicketCard({ ticket }) {
  return (
    <View
      style={{
        backgroundColor: '#141414',
        borderRadius: 14,
        padding: 16,
        marginHorizontal: 20,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#222222',
        gap: 10,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <Title style={{ fontSize: 15, flex: 1 }} numberOfLines={2}>
          {ticket.movieTitle}
        </Title>
        <StatusBadge sessionDate={ticket.sessionDate} />
      </View>

      <View style={{ height: 1, backgroundColor: '#222222' }} />

      <View style={{ gap: 6 }}>
        <Paragraph style={{ fontSize: 12 }}>{ticket.theaterName}</Paragraph>
        <Paragraph style={{ fontSize: 12 }}>{ticket.cityName}</Paragraph>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Paragraph style={{ fontSize: 12 }}>Horário: {ticket.sessionTime}</Paragraph>
          <Paragraph style={{ fontSize: 11 }}>{formatDate(ticket.purchasedAt)}</Paragraph>
        </View>
      </View>
    </View>
  );
}

function EmptyTickets() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 80 }}>
      <Ticket size={52} color="rgba(255,255,255,0.1)" />
      <Paragraph style={{ fontSize: 14, textAlign: 'center', lineHeight: 22 }}>
        Você ainda não tem{'\n'}ingressos reservados
      </Paragraph>
    </View>
  );
}

function MyTickets() {
  const { purchasedTickets } = useTickets();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D0D' }}>
      <View style={{ paddingHorizontal: 20, paddingVertical: 16 }}>
        <TitleSecondary className="text-2xl">Meus Ingressos</TitleSecondary>
      </View>

      <FlatList
        data={purchasedTickets}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => <TicketCard ticket={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24, flexGrow: 1 }}
        ListEmptyComponent={EmptyTickets}
      />
    </SafeAreaView>
  );
}

export default MyTickets;
