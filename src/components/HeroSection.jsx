import React, { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { css } from '../utils/rnCss';
import FormattedText from './FormattedText';

export default function HeroSection({ home }) {
  const { width } = useWindowDimensions();
  const isStacked = width < 840;
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, value) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 1800);
      }
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <View nativeID="home" style={[styles.section, css('pf-hero-bg')]}>
      <View
        style={[
          styles.gridLayer,
          !isStacked && styles.singleViewDesktop,
          css('pf-hero-grid'),
        ]}
      >
        <View style={styles.container}>
          {/* Single-View Split: Identity + Portrait */}
          <View style={[styles.split, isStacked && styles.splitStacked]}>
            <View style={[styles.infoCol, isStacked && styles.infoColStacked]}>
              <Text style={[styles.name, isStacked && styles.nameMobile]}>{home.name}</Text>
              <Text style={styles.designation}>{home.designation}</Text>

              <FormattedText style={styles.about}>{home.about}</FormattedText>
              {home.areasOfInterest ? (
                <View style={styles.interests}>
                  <Text style={styles.interestsTitle}>Areas of Interest</Text>
                  <FormattedText style={styles.interestsText}>
                    {home.areasOfInterest}
                  </FormattedText>
                </View>
              ) : null}
            </View>

            <View style={styles.photoCol}>
              <View style={[styles.photoOuter, css('pf-photo-frame')]}>
                <View style={styles.photoInner}>
                  <Image
                    source={{ uri: home.photo }}
                    style={styles.photo}
                    resizeMode="cover"
                    accessibilityLabel={home.name}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Direct Action Bar */}
          <View style={styles.linksSection}>
            <View style={styles.linksRow}>
              {/* LinkedIn */}
              <View style={[styles.linkCard, css('pf-action-pill')]}>
                <Pressable
                  onPress={() => Linking.openURL(home.links.linkedin)}
                  style={styles.linkMainTap}
                >
                  <View style={styles.iconCircleBlue}>
                    <Linkedin size={17} color="#1D4ED8" />
                  </View>
                  <View style={styles.linkTextCol}>
                    <Text style={styles.linkLabel}>LinkedIn</Text>
                    <Text style={styles.linkValue} numberOfLines={1}>
                      {home.links.linkedinLabel || home.links.linkedin}
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => Linking.openURL(home.links.linkedin)}
                  style={styles.cardActionBtn}
                  accessibilityLabel="Open LinkedIn profile"
                >
                  <ArrowUpRight size={14} color="#64748B" />
                </Pressable>
              </View>

              <View style={[styles.linkCard, css('pf-action-pill')]}>
                <Pressable
                  onPress={() => Linking.openURL(home.links.github)}
                  style={styles.linkMainTap}
                >
                  <View style={styles.iconCircleBlue}>
                    <Github size={17} color="#1D4ED8" />
                  </View>
                  <View style={styles.linkTextCol}>
                    <Text style={styles.linkLabel}>GitHub</Text>
                    <Text style={styles.linkValue} numberOfLines={1}>
                      {home.links.githubLabel || home.links.github}
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => Linking.openURL(home.links.github)}
                  style={styles.cardActionBtn}
                  accessibilityLabel="Open GitHub profile"
                >
                  <ArrowUpRight size={14} color="#64748B" />
                </Pressable>
              </View>

              {/* Mail ID */}
              <View style={[styles.linkCard, css('pf-action-pill')]}>
                <Pressable
                  onPress={() => Linking.openURL(`mailto:${home.links.email}`)}
                  style={styles.linkMainTap}
                >
                  <View style={styles.iconCircleBlue}>
                    <Mail size={17} color="#1D4ED8" />
                  </View>
                  <View style={styles.linkTextCol}>
                    <Text style={styles.linkLabel}>Mail ID</Text>
                    <Text style={styles.linkValue} numberOfLines={1}>
                      {home.links.email}
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => handleCopy('email', home.links.email)}
                  style={styles.cardActionBtn}
                  accessibilityLabel="Copy email"
                >
                  {copiedKey === 'email' ? (
                    <Check size={14} color="#16A34A" />
                  ) : (
                    <Copy size={14} color="#64748B" />
                  )}
                </Pressable>
              </View>

              {/* Phone */}
              <View style={[styles.linkCard, css('pf-action-pill')]}>
                <Pressable
                  onPress={() => Linking.openURL(`tel:${home.links.phone.replace(/\s+/g, '')}`)}
                  style={styles.linkMainTap}
                >
                  <View style={styles.iconCircleBlue}>
                    <Phone size={17} color="#1D4ED8" />
                  </View>
                  <View style={styles.linkTextCol}>
                    <Text style={styles.linkLabel}>Phone</Text>
                    <Text style={styles.linkValue} numberOfLines={1}>
                      {home.links.phone}
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => handleCopy('phone', home.links.phone)}
                  style={styles.cardActionBtn}
                  accessibilityLabel="Copy phone"
                >
                  {copiedKey === 'phone' ? (
                    <Check size={14} color="#16A34A" />
                  ) : (
                    <Copy size={14} color="#64748B" />
                  )}
                </Pressable>
              </View>

            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
  },
  gridLayer: {
    width: '100%',
    paddingVertical: 40,
    justifyContent: 'center',
  },
  singleViewDesktop: {
    minHeight: 'calc(100vh - 65px)',
  },
  container: {
    maxWidth: 1180,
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
    gap: 28,
  },
  infoCol: {
    flex: 1.35,
  },
  infoColStacked: {
    width: '100%',
  },
  name: {
    fontSize: 48,
    lineHeight: 56,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: -0.9,
    marginBottom: 4,
  },
  nameMobile: {
    fontSize: 36,
    lineHeight: 44,
  },
  designation: {
    fontSize: 19,
    lineHeight: 28,
    fontWeight: '600',
    color: '#2563EB',
    marginBottom: 18,
  },
  about: {
    fontSize: 16.5,
    lineHeight: 28,
    color: '#334155',
    maxWidth: 610,
    textAlign: 'justify',
  },
  interests: {
    marginTop: 16,
    maxWidth: 610,
  },
  interestsTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
    color: '#0B2D6B',
    marginBottom: 2,
  },
  interestsText: {
    fontSize: 14.5,
    lineHeight: 22,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  photoCol: {
    flex: 0.75,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOuter: {
    width: 268,
    height: 282,
    borderRadius: 30,
    padding: 6,
  },
  photoInner: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  linksSection: {
    marginTop: 38,
    paddingTop: 26,
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  linkCard: {
    flexGrow: 1,
    flexBasis: 230,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 16,
    paddingVertical: 11,
    paddingHorizontal: 13,
    shadowColor: '#0B2D6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },
  linkMainTap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircleBlue: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTextCol: {
    flex: 1,
  },
  linkLabel: {
    fontSize: 11,
    fontWeight: '700',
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
  cardActionBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
