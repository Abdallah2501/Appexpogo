import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View, Image } from 'react-native';

export default function StudentCard() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.card}>
          {/* Bande verte à gauche */}
          <View style={styles.leftStripe} />

          {/* Contenu de la carte */}
          <View style={styles.cardContent}>
            <View style={styles.header}>
              {/* Logo EMSI */}
              <Image
                source={require('./assets/Emsi_logo.jpg')}
                style={styles.logoPlaceholder}
                resizeMode="contain"
              />

              <View style={styles.headerText}>
                <Text style={styles.title}>ÉCOLE MAROCAINE DES SCIENCES DE L'INGÉNIEUR</Text>
                <Text style={styles.subtitle}>CARTE D'ÉTUDIANT 2024 - 2025</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.label}>Nom :</Text>
                <Text style={styles.value}>BENCHERKI</Text>

                <Text style={styles.label}>Prénom :</Text>
                <Text style={styles.value}>ABDALLAH</Text>

                <Text style={styles.label}>Niveau :</Text>
                <Text style={styles.value}>4ème Année IIR</Text>

                <Text style={styles.label}>Matricule :</Text>
                <Text style={styles.value}>C-2023-000800</Text>

                <Text style={styles.label}>Adresse :</Text>
                <Text style={styles.value}>380 Bd Brahim Roudani - Casablanca</Text>
              </View>
            </View>
          </View>
        </View>

        <StatusBar style="dark" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f2f2f2' },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 350,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    flexDirection: 'row',
  },
  leftStripe: {
    width: 12,
    backgroundColor: '#1b7a2f', // Vert EMSI
  },
  cardContent: {
    flex: 1,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 10,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1b7a2f',
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 12,
    color: '#444',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoLeft: {
    flex: 1,
    paddingRight: 8,
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
    fontWeight: '600',
  },
  value: {
    fontSize: 13,
    color: '#222',
    fontWeight: '500',
  },
});
