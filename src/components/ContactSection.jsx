import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowUp, Linkedin, Mail, Phone } from 'lucide-react';
import { css, scrollToSection } from '../utils/rnCss';

export default function ContactSection({ home }) {
  return (
    <View nativeID="contact" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <View style={[styles.infoPanel, css('pf-blue-panel')]}>
          <Text style={styles.panelHeading}>Let&apos;s connect</Text>
          <Text style={styles.panelSub}>
            Reach out directly for roles, research collaborations, speaking invitations, or technical conversations.
          </Text>

          <View style={styles.channelList}>
            <Pressable
              onPress={() => Linking.openURL(`mailto:${home.links.email}`)}
              style={styles.channelRow}
            >
              <View style={styles.channelIcon}>
                <Mail size={17} color="#FFFFFF" />
              </View>
              <View style={styles.channelTextGroup}>
                <Text style={styles.channelLabel}>Mail ID</Text>
                <Text style={styles.channelValue}>{home.links.email}</Text>
              </View>
            </Pressable>

            <Pressable
              onPress={() => Linking.openURL(`tel:${home.links.phone.replace(/\s+/g, '')}`)}
              style={styles.channelRow}
            >
              <View style={styles.channelIcon}>
                <Phone size={17} color="#FFFFFF" />
              </View>
              <View style={styles.channelTextGroup}>
                <Text style={styles.channelLabel}>Phone</Text>
                <Text style={styles.channelValue}>{home.links.phone}</Text>
              </View>
            </Pressable>

            <Pressable
              onPress={() => Linking.openURL(home.links.linkedin)}
              style={styles.channelRow}
            >
              <View style={styles.channelIcon}>
                <Linkedin size={17} color="#FFFFFF" />
              </View>
              <View style={styles.channelTextGroup}>
                <Text style={styles.channelLabel}>LinkedIn</Text>
                <Text style={styles.channelValue}>Connect on LinkedIn</Text>
              </View>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} {home.name}
          </Text>

          <Pressable onPress={() => scrollToSection('home')} style={[styles.topBtn, css('pf-action-pill')]}>
            <ArrowUp size={14} color="#1D4ED8" />
            <Text style={styles.topBtnText}>Back to Top</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingTop: 76,
    paddingBottom: 40,
  },
  container: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  infoPanel: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    borderRadius: 24,
    padding: 30,
  },
  panelHeading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 10,
  },
  panelSub: {
    fontSize: 14.5,
    lineHeight: 23,
    color: '#DBEAFE',
    marginBottom: 26,
  },
  channelList: {
    gap: 16,
    marginBottom: 0,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  channelIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelTextGroup: {
    flex: 1,
  },
  channelLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#BFDBFE',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  channelValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 2,
  },
  footer: {
    marginTop: 56,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#64748B',
  },
  topBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#FFFFFF',
  },
  topBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1D4ED8',
  },
});
