import { useAtom } from 'jotai';
import { useCallback, useEffect, useRef } from 'react';
import atoms from '../../atoms';
import asyncStorage, { keys } from '../../asyncStorage';

const useTickets = () => {
  const [purchasedTickets, setPurchasedTickets] = useAtom(atoms.purchasedTickets);
  const isHydrated = useRef(false);

  useEffect(() => {
    asyncStorage.loadData({ key: keys.purchasedTickets }).then((stored) => {
      if (Array.isArray(stored)) {
        setPurchasedTickets(stored);
      }
      isHydrated.current = true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isHydrated.current) return;
    asyncStorage
      .saveData({ key: keys.purchasedTickets, value: purchasedTickets })
      .catch((err) => console.error('Falha ao persistir ingressos:', err));
  }, [purchasedTickets]);

  const addTicket = useCallback((ticket) => {
    const sessionDate = new Date();
    if (ticket.sessionTime) {
      const normalized = ticket.sessionTime.replace('h', ':');
      const [h, m] = normalized.split(':');
      const hours = parseInt(h, 10);
      const minutes = parseInt(m ?? '0', 10);
      if (!isNaN(hours)) {
        sessionDate.setHours(hours, minutes, 0, 0);
      }
    }
    setPurchasedTickets((prev) => [
      { ...ticket, sessionDate: sessionDate.toISOString(), purchasedAt: new Date().toISOString() },
      ...prev,
    ]);
  }, []);

  return {
    purchasedTickets,
    addTicket,
  };
};

export default useTickets;
