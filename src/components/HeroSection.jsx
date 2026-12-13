import React, { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { css, scrollToSection } from '../utils/rnCss';

export default function HeroSection({ profile }) {
  const { width } = useWindowDimensions();
  const isStacked = width < 880;
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, value) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
      }
    } catch {
      // Fallback handled silently
    }
  };

  return (
    <View nativeID="home" style={[styles.section, css('pf-hero-bg')]}>
      <View style={[styles.gridOverlay, css('pf-hero-grid')]}>
        <View style={styles.container}>
          {/* Top Split: Identity + Photo */}
          <View style={[styles.heroSplit, isStacked && styles.heroSplitStacked]}>
            {/* Left Column: Name, Designation, About Me */}
            <View style={[styles.leftCol, isStacked && styles.leftColStacked]}>
              <View style={styles.statusBadge}>
                <Sparkles size={14} color="#1D4ED8" />
                <Text style={styles.statusText}>{profile.availability}</Text>
              </View>

              <Text style={styles.greeting}>Hello, I&apos;m</Text>
              <Text style={[styles.name, isStacked && styles.nameMobile]}>{profile.name}</Text>
              <Text style={styles.designation}>{profile.designation}</Text>

              <Text style={styles.aboutText}>{profile.about}</Text>

              <View style={styles.metaRow}>
                <View style={styles.locationPill}>
                  <MapPin size={14} color="#2563EB" />
                  <Text style={styles.locationText}>{profile.location}</Text>
                </View>

                <Pressable
                  onPress={() => scrollToSection('contact')}
                  style={styles.quickConnectLink}
                >
                  <Text style={styles.quickConnectText}>Get in Touch</Text>
                  <ArrowDownRight size={15} color="#1D4ED8" />
                </Pressable>
              </View>

              {/* Highlights Strip */}
              <View style={styles.statsRow}>
                {profile.highlights.map((stat) => (
                  <View key={stat.label} style={[styles.statBox, css('pf-card')]}>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Right Column: Photo Frame */}
            <View style={styles.rightCol}>
              <View style={[styles.photoOuter, css('pf-photo-frame')]}>
                <View style={styles.photoInner}>
                  <Image
                    source={{ uri: profile.photo }}
                    style={styles.photoImage}
                    resizeMode="cover"
                    accessibilityLabel={`${profile.name} portrait`}
                  />
                </View>
              </View>
              <View style={styles.photoCaptionBadge}>
                <View style={styles.onlineDot} />
                <Text style={styles.photoCaptionText}>{profile.name}</Text>
              </View>
            </View>
          </View>

          {/* Below Hero: LinkedIn, Mail ID, Phone Number, Resume Links */}
          <View style={styles.linksBarWrapper}>
            <Text style={styles.linksBarHeading}>Connect &amp; Credentials</Text>
            <View style={styles.linksBar}>
              {/* LinkedIn */}
              <Pressable
                onPress={() => Linking.openURL(profile.links.linkedin)}
                style={[styles.linkPill, styles.linkPillWhite, css('pf-action-pill')]}
              >
                <View style={styles.iconCircleBlue}>
                  <Linkedin size={18} color="#1D4ED8" />
                </View>
                <View style={styles.linkTextGroup}>
                  <Text style={styles.linkLabel}>LinkedIn</Text>
                  <Text style={styles.linkValue} numberOfLines={1}>
                    linkedin.com/in/sanjay-jayakumar
                  </Text>
                </View>
              </Pressable>

              {/* Mail ID */}
              <View style={[styles.linkPill, styles.linkPillWhite, css('pf-action-pill')]}>
                <Pressable
                  onPress={() => Linking.openURL(`mailto:${profile.links.email}`)}
                  style={styles.linkPillMain}
                >
                  <View style={styles.iconCircleBlue}>
                    <Mail size={18} color="#1D4ED8" />
                  </View>
                  <View style={styles.linkTextGroup}>
                    <Text style={styles.linkLabel}>Mail ID</Text>
                    <Text style={styles.linkValue} numberOfLines={1}>
                      {profile.links.email}
                    </Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => handleCopy('email', profile.links.email)}
                  style={styles.copyBtn}
                  accessibilityLabel="Copy email address"
                >
                  {copiedKey === 'email' ? (
                    <Check size={15} color="#16A34A" />
                  ) : (
                    <Copy size={15} color="#64748B" />
                  )}
                </Pressable>
              </View>

              {/* Phone Number */}
              <View style={[styles.linkPill, styles.linkPillWhite, css('pf-action-pill')]}>
                <Pressable
                  onPress={() => Linking.openURL(`tel:${profile.links.phone.replace(/\s+/g, '')}`)}
                  style={styles.linkPillMain}
                >
                  <View style={styles.iconCircleBlue}>
                    <Phone size={18} color="#1D4ED8" />
                  </View>
                  <View style={styles.linkTextGroup}>
                    <Text style={styles.linkLabel}>Phone</Text>
                    <Text style={styles.linkValue}>{profile.links.phone}</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => handleCopy('phone', profile.links.phone)}
                  style={styles.copyBtn}
                  accessibilityLabel="Copy phone number"
                >
                  {copiedKey === 'phone' ? (
                    <Check size={15} color="#16A34A" />
                  ) : (
                    <Copy size={15} color="#64748B" />
                  )}
                </Pressable>
              </View>

              {/* Resume Link */}
              <Pressable
                onPress={() => Linking.openURL(profile.links.resume)}
                style={[styles.linkPill, styles.resumePill, css('pf-btn-primary')]}
              >
                <View style={styles.iconCircleWhite}>
                  <FileText size={18} color="#FFFFFF" />
                </View>
                <View style={styles.linkTextGroup}>
                  <Text style={styles.resumeLabel}>Curriculum Vitae</Text>
                  <Text style={styles.resumeValue}>View / Download Resume</Text>
                </View>
              </Pressable>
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
  gridOverlay: {
    width: '100%',
    paddingTop: 56,
    paddingBottom: 68,
  },
  container: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  heroSplit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 48,
  },
  heroSplitStacked: {
    flexDirection: 'column-reverse',
    gap: 32,
  },
  leftCol: {
    flex: 1.25,
  },
  leftColStacked: {
    width: '100%',
    alignItems: 'flex-start',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 999,
    marginBottom: 20,
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2563EB',
    marginBottom: 4,
  },
  name: {
    fontSize: 50,
    lineHeight: 58,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: -0.8,
    marginBottom: 10,
  },
  nameMobile: {
    fontSize: 38,
    lineHeight: 46,
  },
  designation: {
    fontSize: 19,
    lineHeight: 28,
    fontWeight: '700',
    color: '#1D4ED8',
    marginBottom: 18,
  },
  aboutText: {
    fontSize: 16.5,
    lineHeight: 28,
    color: '#334155',
    maxWidth: 620,
    marginBottom: 22,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 16,
    marginBottom: 28,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  locationText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1E3A8A',
  },
  quickConnectLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  quickConnectText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  statBox: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    minWidth: 140,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1D4ED8',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  statLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 2,
  },
  rightCol: {
    flex: 0.85,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOuter: {
    width: 310,
    height: 310,
    borderRadius: 36,
    padding: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoInner: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  photoCaptionBadge: {
    marginTop: -18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    shadowColor: '#0B2D6B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#2563EB',
  },
  photoCaptionText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0B2D6B',
  },
  linksBarWrapper: {
    marginTop: 48,
    paddingTop: 28,
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
  },
  linksBarHeading: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: '#2563EB',
    marginBottom: 14,
  },
  linksBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  linkPill: {
    flexGrow: 1,
    flexBasis: 235,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  linkPillWhite: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    shadowColor: '#0B2D6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },
  linkPillMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircleBlue: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleWhite: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkTextGroup: {
    flex: 1,
    marginLeft: 2,
  },
  linkLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  linkValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
  },
  copyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  resumePill: {
    gap: 12,
    justifyContent: 'flex-start',
  },
  resumeLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#DBEAFE',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  resumeValue: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
});
