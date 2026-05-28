import { ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import Card from '../components/Card';

const CARDS = [
  { title: 'Música',      icon: 'musical-notes', description: 'Escucha tus listas favoritas.' },
  { title: 'Fotos',       icon: 'images',        description: 'Explora y organiza tus recuerdos.' },
  { title: 'Salud',       icon: 'heart',         description: 'Monitorea tu bienestar.' },
  { title: 'Viajes',      icon: 'airplane',      description: 'Planifica tus aventuras.' },
  { title: 'Finanzas',    icon: 'wallet',        description: 'Controla tus gastos.' },
  { title: 'Aprendizaje', icon: 'school',        description: 'Accede a recursos educativos.' },
];

export default function ExploreScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      {CARDS.map(card => <Card key={card.title} title={card.title} icon={card.icon} description={card.description} />)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { padding: 24, paddingBottom: 40 } });