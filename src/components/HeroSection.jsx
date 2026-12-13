import React from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { FileText, Linkedin, Mail, Phone } from 'lucide-react';
import { css } from '../utils/rnCss';

export default function HeroSection({ home }) {
  const { width } = useWindowDimensions();
  const isStacked = width < 820;

  return (
    <View
      nativeID="home"
      style={[
        styles.section,
        !isStacked && styles.singleViewDesktop,
        css('pf-hero-bg'),
      ]}
    >
      <View style={styles.container}>
        {/* Main Single-View Row: Details Left, Photo Right */}
        <View style={[styles.split, isStacked && styles.splitStacked]}>
          <View style={[styles.infoCol, isStacked && styles.infoColStacked]}>
            <Text style={[styles.name, isStacked && styles.nameMobile]}>{home.name}</Text>
            <Text style={styles.designation}>{home.designation}</Text>
            <Text style={styles.about}>{home.about}</Text>
          </View>

          <View style={styles.photoCol}>
            <View style={styles.photoFrame}>
              <Image
                source={{ uri: home.photo }}
                style={styles.photo}
                resizeMode="cover"
                accessibilityLabel={home.name}
              />
            </View>
          </View>
        </View>

        {/* Bottom Direct Links Row: LinkedIn, Mail ID, Phone Number, Resume */}
        <View style={styles.linksDivider} />

        <View style={styles.linksRow}>
          <Pressable
            onPress={() => Linking.openURL(home.links.linkedin)}
            style={[styles.linkCard, css('pf-pill')]}
          >
            <View style={styles.iconBox}>
              <Linkedin size={16} color="#1D4ED8" />
            </View>
            <View style={styles.linkTextCol}>
              <Text style={styles.linkLabel}>LinkedIn</Text>
              <Text style={styles.linkValue} numberOfLines={1}>
                {home.links.linkedinLabel || home.links.linkedin}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL(`mailto:${home.links.email}`)}
            style={[styles.linkCard, css('pf-pill')]}
          >
            <View style={styles.iconBox}>
              <Mail size={16} color="#1D4ED8" />
            </View>
            <View style={styles.linkTextCol}>
              <Text style={styles.linkLabel}>Mail ID</Text>
              <Text style={styles.linkValue} numberOfLines={1}>
                {home.links.email}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL(`tel:${home.links.phone.replace(/\s+/g, '')}`)}
            style={[styles.linkCard, css('pf-pill')]}
          >
            <View style={styles.iconBox}>
              <Phone size={16} color="#1D4ED8" />
            </View>
            <View style={styles.linkTextCol}>
              <Text style={styles.linkLabel}>Phone</Text>
              <Text style={styles.linkValue} numberOfLines={1}>
                {home.links.phone}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL(home.links.resume)}
            style={[styles.resumeCard, css('pf-btn-blue')]}
          >
            <View style={styles.resumeIconBox}>
              <FileText size={16} color="#FFFFFF" />
            </View>
            <View style={styles.linkTextCol}>
              <Text style={styles.resumeLabel}>Resume</Text>
              <Text style={styles.resumeValue} numberOfLines={1}>
                View CV
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingVertical: 36,
    justifyContent: 'center',
  },
  singleViewDesktop: {
    minHeight: 'calc(100vh - 61px)',
  },
  container: {
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  split: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 48,
  },
  splitStacked: {
    flexDirection: 'column-reverse',
    alignItems: 'flex-start',
    gap: 24,
  },
  infoCol: {
    flex: 1.35,
  },
  infoColStacked: {
    width: '100%',
  },
  name: {
    fontSize: 44,
    lineHeight: 52,
    fontWeight: '800',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: -0.8,
    marginBottom: 8,
  },
  nameMobile: {
    fontSize: 34,
    lineHeight: 42,
  },
  designation: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: '#1D4ED8',
    marginBottom: 16,
  },
  about: {
    fontSize: 16,
    lineHeight: 26,
    color: '#334155',
    maxWidth: 590,
  },
  photoCol: {
    flex: 0.75,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  photoFrame: {
    width: 240,
    height: 256,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#BFDBFE',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  linksDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginTop: 32,
    marginBottom: 22,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  linkCard: {
    flexGrow: 1,
    flexBasis: 220,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTextCol: {
    flex: 1,
  },
  linkLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  linkValue: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
  },
  resumeCard: {
    flexGrow: 1,
    flexBasis: 190,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  resumeIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DBEAFE',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  resumeValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
});
