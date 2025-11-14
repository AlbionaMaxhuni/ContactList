import 'react-native-gesture-handler';
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SectionList,
  Image,
  TouchableOpacity,
  TextInput,
  Linking,
  Alert,
  Modal,
  Animated,
} from 'react-native';
import { Swipeable, GestureHandlerRootView } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';

// --- Data iniciale ---
const initialContacts = [ {
    "id": "1",
    "name": "Agnesa Maxhuni",
    "email": "agnesa.maxhuni@umib.net",
    "phone": "+383 49 400 849",
    "avatar": "https://i.pravatar.cc/150?img=1",
    "address": "Rr. Driton Maxhuni, Mitrovicë"
  },
  {
    "id": "2",
    "name": "Alma Muzliukaj",
    "email": "alma.muzliukaj@umib.net",
    "phone": "+383 49 348 744",
    "avatar": "https://i.pravatar.cc/150?img=2",
    "address": "Rr. Dëshmorët e Kombit, Mitrovicë"
  },
  {
    "id": "3",
    "name": "Albina Gashi",
    "email": "albina.gashi@hotmail.com",
    "phone": "+383 44 345 678",
    "avatar": "https://i.pravatar.cc/150?img=3",
    "address": "Rr. UCK 78, Pejë"
  },
  {
    "id": "4",
    "name": "Bekim Hoxha",
    "email": "bekim.h@outlook.com",
    "phone": "+383 45 456 789",
    "avatar": "https://i.pravatar.cc/150?img=4",
    "address": "Rr. Zahir Pajaziti 23, Gjakovë"
  },
  {
    "id": "5",
    "name": "Besarta Dervishi",
    "email": "besarta.d@gmail.com",
    "phone": "+383 48 567 890",
    "avatar": "https://i.pravatar.cc/150?img=5",
    "address": "Rr. Mbretëresha Teuta 56, Prishtinë"
  },
  {
    "id": "6",
    "name": "Blerta Rexhepi",
    "email": "blerta.rexhepi@hotmail.com",
    "phone": "+383 44 678 901",
    "avatar": "https://i.pravatar.cc/150?img=6",
    "address": "Rr. Dardania 89, Ferizaj"
  },
  {
    "id": "7",
    "name": "Dardan Berisha",
    "email": "dardan.berisha@gmail.com",
    "phone": "+383 49 789 012",
    "avatar": "https://i.pravatar.cc/150?img=7",
    "address": "Rr. Bill Clinton 34, Prishtinë"
  },
  {
    "id": "8",
    "name": "Diana Kastrati",
    "email": "diana.kastrati@yahoo.com",
    "phone": "+383 44 890 123",
    "avatar": "https://i.pravatar.cc/150?img=8",
    "address": "Rr. Agim Ramadani 67, Mitrovicë"
  },
  {
    "id": "9",
    "name": "Driton Haliti",
    "email": "driton.haliti@outlook.com",
    "phone": "+383 45 901 234",
    "avatar": "https://i.pravatar.cc/150?img=9",
    "address": "Rr. Rexhep Mala 12, Pejë"
  },
  {
    "id": "10",
    "name": "Donika Sejdiu",
    "email": "donika.s@gmail.com",
    "phone": "+383 48 012 345",
    "avatar": "https://i.pravatar.cc/150?img=10",
    "address": "Rr. Sheshi Nënë Tereza 90, Prizren"
  },
  {
    "id": "11",
    "name": "Edon Fazliu",
    "email": "edon.fazliu@hotmail.com",
    "phone": "+383 44 123 567",
    "avatar": "https://i.pravatar.cc/150?img=11",
    "address": "Rr. Lidhja e Prizrenit 45, Gjakovë"
  },
  {
    "id": "12",
    "name": "Eliona Ymeri",
    "email": "eliona.ymeri@yahoo.com",
    "phone": "+383 49 234 678",
    "avatar": "https://i.pravatar.cc/150?img=12",
    "address": "Rr. Veternik 78, Prishtinë"
  },
  {
    "id": "13",
    "name": "Enis Shala",
    "email": "enis.shala@gmail.com",
    "phone": "+383 44 345 789",
    "avatar": "https://i.pravatar.cc/150?img=13",
    "address": "Rr. Ismail Qemali 23, Mitrovicë"
  },
  {
    "id": "14",
    "name": "Erblina Gërguri",
    "email": "erblina.gerguri@outlook.com",
    "phone": "+383 45 456 890",
    "avatar": "https://i.pravatar.cc/150?img=14",
    "address": "Rr. Dëshmorët e Kombit 56, Ferizaj"
  },
  {
    "id": "15",
    "name": "Faton Mehmeti",
    "email": "faton.m@gmail.com",
    "phone": "+383 48 567 901",
    "avatar": "https://i.pravatar.cc/150?img=15",
    "address": "Rr. UÇK 34, Pejë"
  },
  {
    "id": "16",
    "name": "Fatime Kelmendi",
    "email": "fatime.kelmendi@hotmail.com",
    "phone": "+383 44 678 012",
    "avatar": "https://i.pravatar.cc/150?img=16",
    "address": "Rr. Elez Agushi 67, Prizren"
  },
  {
    "id": "17",
    "name": "Fitore Jashari",
    "email": "fitore.jashari@yahoo.com",
    "phone": "+383 49 789 123",
    "avatar": "https://i.pravatar.cc/150?img=17",
    "address": "Rr. Adem Jashari 89, Gjakovë"
  },
  {
    "id": "18",
    "name": "Flamur Hyseni",
    "email": "flamur.hyseni@gmail.com",
    "phone": "+383 44 890 234",
    "avatar": "https://i.pravatar.cc/150?img=18",
    "address": "Rr. Tringë Smajli 12, Prishtinë"
  },
  {
    "id": "19",
    "name": "Gent Krasniqi",
    "email": "gent.krasniqi@outlook.com",
    "phone": "+383 45 901 345",
    "avatar": "https://i.pravatar.cc/150?img=19",
    "address": "Rr. Skënderbeu 45, Mitrovicë"
  },
  {
    "id": "20",
    "name": "Gentiana Ahmeti",
    "email": "gentiana.a@gmail.com",
    "phone": "+383 48 012 456",
    "avatar": "https://i.pravatar.cc/150?img=20",
    "address": "Rr. Fehmi Lladrovci 78, Pejë"
  },
  {
    "id": "21",
    "name": "Granit Zeneli",
    "email": "granit.zeneli@hotmail.com",
    "phone": "+383 44 123 678",
    "avatar": "https://i.pravatar.cc/150?img=21",
    "address": "Rr. Bashkimi 23, Ferizaj"
  },
  {
    "id": "22",
    "name": "Gresa Maloku",
    "email": "gresa.maloku@yahoo.com",
    "phone": "+383 49 234 789",
    "avatar": "https://i.pravatar.cc/150?img=22",
    "address": "Rr. Garibaldi 56, Prizren"
  },
  {
    "id": "23",
    "name": "Hana Beqiri",
    "email": "hana.beqiri@gmail.com",
    "phone": "+383 44 345 890",
    "avatar": "https://i.pravatar.cc/150?img=23",
    "address": "Rr. Ukshin Hoti 34, Gjakovë"
  },
  {
    "id": "24",
    "name": "Ilir Musliu",
    "email": "ilir.musliu@outlook.com",
    "phone": "+383 45 456 901",
    "avatar": "https://i.pravatar.cc/150?img=24",
    "address": "Rr. Marin Barleti 67, Prishtinë"
  },
  {
    "id": "25",
    "name": "Iliriana Salihu",
    "email": "iliriana.s@gmail.com",
    "phone": "+383 48 567 012",
    "avatar": "https://i.pravatar.cc/150?img=25",
    "address": "Rr. Sheshi i Lirisë 89, Mitrovicë"
  },
  {
    "id": "26",
    "name": "Jeton Bytyqi",
    "email": "jeton.bytyqi@hotmail.com",
    "phone": "+383 44 678 123",
    "avatar": "https://i.pravatar.cc/150?img=26",
    "address": "Rr. Dëshmorët 12, Pejë"
  },
  {
    "id": "27",
    "name": "Kaltrina Gashi",
    "email": "kaltrina.gashi@yahoo.com",
    "phone": "+383 49 789 234",
    "avatar": "https://i.pravatar.cc/150?img=27",
    "address": "Rr. Muharrem Fejza 45, Ferizaj"
  },
  {
    "id": "28",
    "name": "Leart Krasniqi",
    "email": "leart.k@gmail.com",
    "phone": "+383 44 890 345",
    "avatar": "https://i.pravatar.cc/150?img=28",
    "address": "Rr. Rruga B 78, Prizren"
  },
  {
    "id": "29",
    "name": "Liridona Hoxha",
    "email": "liridona.hoxha@outlook.com",
    "phone": "+383 45 901 456",
    "avatar": "https://i.pravatar.cc/150?img=29",
    "address": "Rr. Xheladin Deda 23, Gjakovë"
  },
  {
    "id": "30",
    "name": "Luan Berisha",
    "email": "luan.berisha@gmail.com",
    "phone": "+383 48 012 567",
    "avatar": "https://i.pravatar.cc/150?img=30",
    "address": "Rr. Sulejman Vokshi 56, Prishtinë"
  },
  {
    "id": "31",
    "name": "Majlinda Kastrati",
    "email": "majlinda.k@hotmail.com",
    "phone": "+383 44 123 789",
    "avatar": "https://i.pravatar.cc/150?img=31",
    "address": "Rr. Fan Noli 34, Mitrovicë"
  },
  {
    "id": "32",
    "name": "Mërgim Morina",
    "email": "mergim.morina@yahoo.com",
    "phone": "+383 49 234 890",
    "avatar": "https://i.pravatar.cc/150?img=32",
    "address": "Rr. Leke Dukagjini 67, Pejë"
  },
  {
    "id": "33",
    "name": "Mimoza Rexha",
    "email": "mimoza.rexha@gmail.com",
    "phone": "+383 44 345 901",
    "avatar": "https://i.pravatar.cc/150?img=33",
    "address": "Rr. Bulevardi i Pavarësisë 89, Ferizaj"
  },
  {
    "id": "34",
    "name": "Naim Halili",
    "email": "naim.halili@outlook.com",
    "phone": "+383 45 456 012",
    "avatar": "https://i.pravatar.cc/150?img=34",
    "address": "Rr. Mbretëresha Teutë 12, Prizren"
  },
  {
    "id": "35",
    "name": "Nora Kelmendi",
    "email": "nora.k@gmail.com",
    "phone": "+383 48 567 123",
    "avatar": "https://i.pravatar.cc/150?img=35",
    "address": "Rr. Hajdar Dushi 45, Gjakovë"
  },
  {
    "id": "36",
    "name": "Orhan Gërguri",
    "email": "orhan.gerguri@hotmail.com",
    "phone": "+383 44 678 234",
    "avatar": "https://i.pravatar.cc/150?img=36",
    "address": "Rr. Ramiz Sadiku 78, Prishtinë"
  },
  {
    "id": "37",
    "name": "Petrit Shala",
    "email": "petrit.shala@yahoo.com",
    "phone": "+383 49 789 345",
    "avatar": "https://i.pravatar.cc/150?img=37",
    "address": "Rr. Faik Konica 23, Mitrovicë"
  },
  {
    "id": "38",
    "name": "Pranvera Ahmeti",
    "email": "pranvera.ahmeti@gmail.com",
    "phone": "+383 44 890 456",
    "avatar": "https://i.pravatar.cc/150?img=38",
    "address": "Rr. Qamil Hoxha 56, Pejë"
  },
  {
    "id": "39",
    "name": "Qëndrim Mehmeti",
    "email": "qendrim.m@outlook.com",
    "phone": "+383 45 901 567",
    "avatar": "https://i.pravatar.cc/150?img=39",
    "address": "Rr. Jeta e Re 34, Ferizaj"
  },
  {
    "id": "40",
    "name": "Rinor Zeneli",
    "email": "rinor.zeneli@gmail.com",
    "phone": "+383 48 012 678",
    "avatar": "https://i.pravatar.cc/150?img=40",
    "address": "Rr. Lidhja e Lezhës 67, Prizren"
  },
  {
    "id": "41",
    "name": "Saranda Krasniqi",
    "email": "saranda.k@hotmail.com",
    "phone": "+383 44 123 890",
    "avatar": "https://i.pravatar.cc/150?img=41",
    "address": "Rr. Isa Boletini 89, Gjakovë"
  },
  {
    "id": "42",
    "name": "Shpend Hyseni",
    "email": "shpend.hyseni@yahoo.com",
    "phone": "+383 49 234 901",
    "avatar": "https://i.pravatar.cc/150?img=42",
    "address": "Rr. Perandori Justinian 12, Prishtinë"
  },
  {
    "id": "43",
    "name": "Teuta Maloku",
    "email": "teuta.maloku@gmail.com",
    "phone": "+383 44 345 012",
    "avatar": "https://i.pravatar.cc/150?img=43",
    "address": "Rr. Ataturk 45, Mitrovicë"
  },
  {
    "id": "44",
    "name": "Urim Berisha",
    "email": "urim.berisha@outlook.com",
    "phone": "+383 45 456 123",
    "avatar": "https://i.pravatar.cc/150?img=44",
    "address": "Rr. Xhevdet Doda 78, Pejë"
  },
  {
    "id": "45",
    "name": "Valdete Gashi",
    "email": "valdete.g@gmail.com",
    "phone": "+383 48 567 234",
    "avatar": "https://i.pravatar.cc/150?img=45",
    "address": "Rr. Sami Frashëri 23, Ferizaj"
  },
  {
    "id": "46",
    "name": "Visar Kastrati",
    "email": "visar.kastrati@hotmail.com",
    "phone": "+383 44 678 345",
    "avatar": "https://i.pravatar.cc/150?img=46",
    "address": "Rr. Naim Frashëri 56, Prizren"
  },
  {
    "id": "47",
    "name": "Vjollca Hoxha",
    "email": "vjollca.hoxha@yahoo.com",
    "phone": "+383 49 789 456",
    "avatar": "https://i.pravatar.cc/150?img=47",
    "address": "Rr. Vaso Pasha 34, Gjakovë"
  },
  {
    "id": "48",
    "name": "Xhevdet Morina",
    "email": "xhevdet.morina@gmail.com",
    "phone": "+383 44 890 567",
    "avatar": "https://i.pravatar.cc/150?img=48",
    "address": "Rr. Afërdita 67, Prishtinë"
  },
  {
    "id": "49",
    "name": "Ylber Haliti",
    "email": "ylber.haliti@outlook.com",
    "phone": "+383 45 901 678",
    "avatar": "https://i.pravatar.cc/150?img=49",
    "address": "Rr. Mujo Ulqinaku 89, Mitrovicë"
  },
  {
    "id": "50",
    "name": "Yllka Sejdiu",
    "email": "yllka.s@gmail.com",
    "phone": "+383 48 012 789",
    "avatar": "https://i.pravatar.cc/150?img=50",
    "address": "Rr. Azem Bejta 12, Pejë"
  }
];

function groupContacts(list) {
  const grouped = {};
  list.forEach((c) => {
    if (!c || !c.name) return;
    const firstLetter = c.name[0].toUpperCase();
    if (!grouped[firstLetter]) grouped[firstLetter] = [];
    grouped[firstLetter].push(c);
  });

  return Object.keys(grouped)
    .sort()
    .map((letter) => ({
      title: letter,
      data: grouped[letter].sort((a, b) => a.name.localeCompare(b.name)),
    }));
}

export default function App() {
  const [contactList, setContactList] = useState(initialContacts);
  const [search, setSearch] = useState('');
  const [modalAddVisible, setModalAddVisible] = useState(false);
  const [modalEditVisible, setModalEditVisible] = useState(false);
  const [currentContact, setCurrentContact] = useState(null);
  const [newContact, setNewContact] = useState({ name: '', phone: '', email: '' });
  const sectionListRef = useRef(null);

  const [modalAnim] = useState(new Animated.Value(0));
  useEffect(() => {
    if (modalEditVisible) {
      Animated.timing(modalAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(modalAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [modalEditVisible]);

  const filteredContacts = contactList.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );
  const sections = groupContacts(filteredContacts);

  const handleCall = (phone) => {
    if (!phone) return;
    Linking.openURL(`tel:${phone}`).catch(() =>
      Alert.alert('Gabim', 'Nuk mund të hapë aplikacionin e thirrjeve.')
    );
  };

  const handleEmail = (email) => {
    if (!email) return;
    Linking.openURL(`mailto:${email}`).catch(() =>
      Alert.alert('Gabim', 'Nuk mund të hapë aplikacionin e postës.')
    );
  };

  const handleDelete = (id) => {
    setContactList((prev) => prev.filter((c) => c.id !== id));
  };

  const confirmDelete = (id, name) => {
    Alert.alert(
      'Konfirmo fshirjen',
      `A je i sigurt që do të fshish kontaktin "${name}"?`,
      [
        { text: 'Anulo', style: 'cancel' },
        { text: 'Fshi', style: 'destructive', onPress: () => handleDelete(id) },
      ]
    );
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      Alert.alert('Gabim', 'Vendos emrin dhe numrin e telefonit.');
      return;
    }
    const avatarUrl = `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70 + 1)}`;
    const newItem = { ...newContact, avatar: avatarUrl, id: Date.now().toString() };
    setContactList((prev) => [...prev, newItem]);
    setModalAddVisible(false);
    setNewContact({ name: '', phone: '', email: '' });
  };

  const handleEditContact = () => {
    if (!currentContact.name || !currentContact.phone) {
      Alert.alert('Gabim', 'Vendos emrin dhe numrin e telefonit.');
      return;
    }
    setContactList((prev) =>
      prev.map((c) => (c.id === currentContact.id ? currentContact : c))
    );
    setModalEditVisible(false);
    setCurrentContact(null);
  };

  const renderLeftActions = (item) => (
    <View style={styles.leftActions}>
      <TouchableOpacity
        style={styles.circleButtonDelete}
        onPress={() => confirmDelete(item.id, item.name)}
      >
        <Text style={styles.actionText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  const renderRightActions = (item) => (
    <View style={styles.rightActions}>
      <TouchableOpacity style={styles.circleButton} onPress={() => handleCall(item.phone)}>
        <Text style={styles.actionText}>📞</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.circleButton} onPress={() => handleEmail(item.email)}>
        <Text style={styles.actionText}>✉️</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }) => (
    <Swipeable
      renderLeftActions={() => renderLeftActions(item)}
      renderRightActions={() => renderRightActions(item)}
      overshootLeft={false}
      overshootRight={false}
    >
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onLongPress={() => {
          setCurrentContact(item);
          setModalEditVisible(true);
        }}
      >
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.phone}>{item.phone}</Text>
          {item.email ? <Text style={styles.email}>{item.email}</Text> : null}
        </View>
      </TouchableOpacity>
    </Swipeable>
  );

  const scrollToSection = (letter) => {
    const sectionIndex = sections.findIndex((s) => s.title === letter);
    if (sectionIndex !== -1 && sectionListRef.current) {
      sectionListRef.current.scrollToLocation({
        sectionIndex,
        itemIndex: 0,
        viewOffset: 0,
        animated: true,
      });
    }
  };

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LinearGradient colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.header}>
        <Text style={styles.title}>📱 Lista e Kontakteve ({filteredContacts.length})</Text>
      </LinearGradient>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.search}
          placeholder="Kërko kontakt..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={styles.clearButton}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>X</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalAddVisible(true)}
      >
        <Text style={{ color: '#fff', fontSize: 18 }}>➕ Shto Kontakt</Text>
      </TouchableOpacity>

      <View style={{ flex: 1, flexDirection: 'row' }}>
        <SectionList
          ref={sectionListRef}
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          renderSectionHeader={({ section: { title } }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionHeaderText}>{title}</Text>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 30 }}
          style={{ backgroundColor: '#f2f2f2', flex: 1 }}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.sidebar}>
          {alphabet.map((letter) => (
            <TouchableOpacity key={letter} onPress={() => scrollToSection(letter)}>
              <Text style={styles.sidebarLetter}>{letter}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Modal Shto Kontakt */}
      <Modal visible={modalAddVisible} transparent animationType="slide" onRequestClose={() => setModalAddVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Shto Kontakt</Text>
            <TextInput
              style={styles.modalInput}
              value={newContact.name}
              onChangeText={(text) => setNewContact({ ...newContact, name: text })}
              placeholder="Emri Mbiemri"
            />
            <TextInput
              style={styles.modalInput}
              value={newContact.phone}
              keyboardType="phone-pad"
              onChangeText={(text) => setNewContact({ ...newContact, phone: text.replace(/[^0-9+]/g, '') })}
              placeholder="Numri i telefonit"
            />
            <TextInput
              style={styles.modalInput}
              value={newContact.email}
              onChangeText={(text) => setNewContact({ ...newContact, email: text })}
              placeholder="Email (opsional)"
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
              <TouchableOpacity onPress={() => setModalAddVisible(false)} style={styles.modalButton}>
                <Text style={{ color: '#fff' }}>Anulo</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddContact} style={[styles.modalButton, { backgroundColor: '#3b5998' }]}>
                <Text style={{ color: '#fff' }}>Shto</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Edit Kontakt */}
      <Modal visible={modalEditVisible} transparent animationType="none" onRequestClose={() => setModalEditVisible(false)}>
        <Animated.View
          style={[
            styles.modalContainer,
            {
              opacity: modalAnim,
              transform: [
                {
                  translateY: modalAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Contact</Text>
            <TextInput
              style={styles.modalInput}
              value={currentContact?.name}
              onChangeText={(text) => setCurrentContact({ ...currentContact, name: text })}
              placeholder="Emri Mbiemri"
            />
            <TextInput
              style={styles.modalInput}
              value={currentContact?.phone}
              keyboardType="phone-pad"
              onChangeText={(text) => setCurrentContact({ ...currentContact, phone: text.replace(/[^0-9+]/g, '') })}
              placeholder="Numri i telefonit"
            />
            <TextInput
              style={styles.modalInput}
              value={currentContact?.email}
              onChangeText={(text) => setCurrentContact({ ...currentContact, email: text })}
              placeholder="Email (opsional)"
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
              <TouchableOpacity onPress={() => setModalEditVisible(false)} style={styles.modalButton}>
                <Text style={{ color: '#fff' }}>Anulo</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleEditContact} style={[styles.modalButton, { backgroundColor: '#3b5998' }]}>
                <Text style={{ color: '#fff' }}>Ruaj</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </Modal>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 48, paddingBottom: 18, alignItems: 'center' },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  searchContainer: { flexDirection: 'row', margin: 10, alignItems: 'center', paddingHorizontal: 8 },
  search: { flex: 1, backgroundColor: '#f1f1f1', padding: 12, borderRadius: 16, color: '#000', fontSize: 15 },
  clearButton: { marginLeft: 10, backgroundColor: '#3b5998', padding: 10, borderRadius: 50 },
  addButton: { marginHorizontal: 12, marginBottom: 6, padding: 12, borderRadius: 16, backgroundColor: '#4CAF50', alignItems: 'center' },

  card: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 14 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '700', color: '#222' },
  phone: { color: '#555', marginTop: 2 },
  email: { color: '#666', marginTop: 2, fontSize: 13 },

  sectionHeader: { backgroundColor: '#e0e0e0', paddingVertical: 6, paddingHorizontal: 16 },
  sectionHeaderText: { fontWeight: '700', fontSize: 14, color: '#444' },

  rightActions: { flexDirection: 'row', alignItems: 'center', marginVertical: 6, paddingRight: 6 },
  leftActions: { flexDirection: 'row', alignItems: 'center', marginVertical: 6, paddingLeft: 6 },

  circleButton: { backgroundColor: '#3b5998', width: 48, height: 48, borderRadius: 24, marginHorizontal: 6, justifyContent: 'center', alignItems: 'center' },
  circleButtonDelete: { backgroundColor: '#ff3b30', width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },

  actionText: { color: '#fff', fontSize: 18 },

  sidebar: { position: 'absolute', right: 6, top: 100, bottom: 30, justifyContent: 'center', alignItems: 'center', width: 26, paddingVertical: 6 },
  sidebarLetter: { fontSize: 11, color: '#444', paddingVertical: 4, fontWeight: '700' },

  modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: '#fff', borderRadius: 12, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  modalInput: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginVertical: 8, borderRadius: 8 },
  modalButton: { backgroundColor: '#888', padding: 12, borderRadius: 8, flex: 1, alignItems: 'center', marginHorizontal: 5 },
});
