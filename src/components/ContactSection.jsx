import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ArrowUp, Linkedin, Mail, Phone, Send } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css, scrollToSection } from '../utils/rnCss';

export default function ContactSection({ home }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice('Please enter your name, email, and message.');
      return;
    }

    const subject = encodeURIComponent(`Message from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi ${home.name},\n\n${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
    );
    Linking.openURL(`mailto:${home.links.email}?subject=${subject}&body=${body}`);
    setNotice('Your email app has been opened with the message.');
  };

  return (
    <View nativeID="contact" style={[styles.section, css('pf-section-tint')]}>
      <View style={styles.container}>
        <SectionHeader title="Contact" />

        <View style={css('pf-contact-grid')}>
          {/* Direct Contact Info */}
          <View style={[styles.infoPanel, css('pf-blue-panel')]}>
            <Text style={styles.panelHeading}>Get in touch</Text>
            <Text style={styles.panelText}>
              Feel free to reach out directly for opportunities, research, or speaking inquiries.
            </Text>

            <View style={styles.channelList}>
              <Pressable
                onPress={() => Linking.openURL(`mailto:${home.links.email}`)}
                style={styles.channelRow}
              >
                <Mail size={17} color="#BFDBFE" />
                <Text style={styles.channelValue}>{home.links.email}</Text>
              </Pressable>

              <Pressable
                onPress={() => Linking.openURL(`tel:${home.links.phone.replace(/\s+/g, '')}`)}
                style={styles.channelRow}
              >
                <Phone size={17} color="#BFDBFE" />
                <Text style={styles.channelValue}>{home.links.phone}</Text>
              </Pressable>

              <Pressable
                onPress={() => Linking.openURL(home.links.linkedin)}
                style={styles.channelRow}
              >
                <Linkedin size={17} color="#BFDBFE" />
                <Text style={styles.channelValue}>LinkedIn</Text>
              </Pressable>
            </View>
          </View>

          {/* Clean Message Form */}
          <View style={[styles.formCard, css('pf-card')]}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Message</Text>
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Write your message..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={4}
                style={[styles.input, styles.textArea]}
              />
            </View>

            {notice ? <Text style={styles.noticeText}>{notice}</Text> : null}

            <Pressable onPress={handleSubmit} style={[styles.submitBtn, css('pf-btn-blue')]}>
              <Send size={15} color="#FFFFFF" />
              <Text style={styles.submitText}>Send Message</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} {home.name}
          </Text>

          <Pressable onPress={() => scrollToSection('home')} style={styles.topBtn}>
            <ArrowUp size={14} color="#1D4ED8" />
            <Text style={styles.topBtnText}>Top</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingTop: 64,
    paddingBottom: 36,
  },
  container: {
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  infoPanel: {
    borderRadius: 14,
    padding: 28,
    justifyContent: 'space-between',
  },
  panelHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 8,
  },
  panelText: {
    fontSize: 14.5,
    lineHeight: 22,
    color: '#DBEAFE',
    marginBottom: 24,
  },
  channelList: {
    gap: 14,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  channelValue: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  formCard: {
    borderRadius: 14,
    padding: 26,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F295C',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 14.5,
    color: '#0F172A',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  noticeText: {
    fontSize: 13.5,
    color: '#1D4ED8',
    marginBottom: 12,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '600',
  },
  footer: {
    marginTop: 48,
    paddingTop: 22,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13.5,
    color: '#64748B',
  },
  topBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#FFFFFF',
  },
  topBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1D4ED8',
  },
});
