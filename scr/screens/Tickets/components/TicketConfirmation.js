import React from 'react';
import { View, TouchableOpacity, Modal } from 'react-native';
import { Ticket, CheckCircle } from 'lucide-react-native';
import Text, { TitleSecondary, Title, Paragraph } from '../../../components/text';
import useTickets from '../../../hooks/useTickets';

function TicketConfirmation({ visible, movieName, hour, theaterName, cityName, onClose }) {
  const { addTicket } = useTickets();

  const handleClose = () => {
    addTicket({
      movieTitle: movieName,
      theaterName,
      cityName,
      sessionTime: hour,
    });
    onClose();
  };

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.85)',
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 32,
        }}
      >
        <View
          style={{
            backgroundColor: '#141414',
            borderRadius: 20,
            padding: 28,
            width: '100%',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#6C63FF44',
          }}
        >
          <CheckCircle size={52} color="#6C63FF" style={{ marginBottom: 16 }} />

          <TitleSecondary style={{ fontSize: 20, marginBottom: 8, textAlign: 'center' }}>
            Ingresso Reservado!
          </TitleSecondary>

          <Paragraph style={{ textAlign: 'center', marginBottom: 24, lineHeight: 18 }}>
            Seu ingresso foi reservado com sucesso.
          </Paragraph>

          <View
            style={{
              backgroundColor: '#0D0D0D',
              borderRadius: 12,
              padding: 16,
              width: '100%',
              gap: 10,
              marginBottom: 24,
              borderWidth: 1,
              borderColor: '#222222',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ticket size={16} color="#6C63FF" />
              <Title style={{ fontSize: 13, flex: 1 }}>{movieName}</Title>
            </View>
            <View style={{ height: 1, backgroundColor: '#222222' }} />
            <Paragraph style={{ fontSize: 12 }}>{theaterName}</Paragraph>
            <Paragraph style={{ fontSize: 12 }}>Horário: {hour}</Paragraph>
          </View>

          <TouchableOpacity
            onPress={handleClose}
            style={{
              backgroundColor: '#6C63FF',
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 32,
              width: '100%',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontFamily: 'Mulish-SemiBold', fontSize: 15 }}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

export default TicketConfirmation;
