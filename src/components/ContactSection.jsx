import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  ArrowUp,
  CheckCircle2,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css, scrollToSection } from '../utils/rnCss';

export default function ContactSection({ profile, contact }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    if (contact.formEndpoint) {
      try {
        setSubmitting(true);
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (res.ok) {
          setStatus({
            type: 'success',
            text: 'Message sent! Thank you for reaching out — I will respond shortly.',
          });
          setName('');
          setEmail('');
          setSubject('');
          setMessage('');
          return;
        }
      } catch {
        // Fall through to mailto fallback
      } finally {
        setSubmitting(false);
      }
    }

    // Clean static-site mailto fallback
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi ${profile.name},\n\n${message.trim()}\n\nBest regards,\n${name.trim()}\n${email.trim()}`
    );
    Linking.openURL(`mailto:${profile.links.email}?subject=${mailSubject}&body=${mailBody}`);
    setStatus({
      type: 'success',
      text: 'Your email client has been opened with your pre-filled message.',
    });
  };

  return (
    <View nativeID="contact" style={[styles.section, css('pf-section-white')]}>
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Get In Touch"
          title="Contact"
          subtitle={contact.subtext}
        />

        <View style={css('pf-contact-grid')}>
          {/* Left Royal Blue Direct Info Panel */}
          <View style={[styles.infoPanel, css('pf-blue-panel')]}>
            <Text style={styles.panelTitle}>{contact.headline}</Text>
            <Text style={styles.panelSub}>
              Reach out directly through any of the channels below or send a quick note using the form.
            </Text>

            <View style={styles.channelList}>
              <Pressable
                onPress={() => Linking.openURL(`mailto:${profile.links.email}`)}
                style={styles.channelRow}
              >
                <View style={styles.channelIcon}>
                  <Mail size={18} color="#FFFFFF" />
                </View>
                <View style={styles.channelTextGroup}>
                  <Text style={styles.channelLabel}>Email</Text>
                  <Text style={styles.channelValue}>{profile.links.email}</Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => Linking.openURL(`tel:${profile.links.phone.replace(/\s+/g, '')}`)}
                style={styles.channelRow}
              >
                <View style={styles.channelIcon}>
                  <Phone size={18} color="#FFFFFF" />
                </View>
                <View style={styles.channelTextGroup}>
                  <Text style={styles.channelLabel}>Phone</Text>
                  <Text style={styles.channelValue}>{profile.links.phone}</Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => Linking.openURL(profile.links.linkedin)}
                style={styles.channelRow}
              >
                <View style={styles.channelIcon}>
                  <Linkedin size={18} color="#FFFFFF" />
                </View>
                <View style={styles.channelTextGroup}>
                  <Text style={styles.channelLabel}>LinkedIn</Text>
                  <Text style={styles.channelValue}>Connect on LinkedIn</Text>
                </View>
              </Pressable>

              <View style={styles.channelRow}>
                <View style={styles.channelIcon}>
                  <MapPin size={18} color="#FFFFFF" />
                </View>
                <View style={styles.channelTextGroup}>
                  <Text style={styles.channelLabel}>Location</Text>
                  <Text style={styles.channelValue}>{profile.location}</Text>
                </View>
              </View>
            </View>

            <View style={styles.socialStrip}>
              <Pressable
                onPress={() => Linking.openURL(profile.links.github)}
                style={styles.socialBtn}
              >
                <Github size={16} color="#FFFFFF" />
                <Text style={styles.socialBtnText}>GitHub</Text>
              </Pressable>
              <Pressable
                onPress={() => Linking.openURL(profile.links.resume)}
                style={styles.socialBtn}
              >
                <FileText size={16} color="#FFFFFF" />
                <Text style={styles.socialBtnText}>Resume</Text>
              </Pressable>
            </View>
          </View>

          {/* Right White Message Form */}
          <View style={[styles.formCard, css('pf-card')]}>
            <Text style={styles.formHeading}>Send a Message</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Your Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Jane Doe"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="jane@organization.com"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Subject</Text>
              <TextInput
                value={subject}
                onChangeText={setSubject}
                placeholder="Research collaboration, speaking invite, or role"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Message</Text>
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Write your message here..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={5}
                style={[styles.input, styles.textArea]}
              />
            </View>

            {status.text ? (
              <View
                style={[
                  styles.statusBox,
                  status.type === 'error' ? styles.statusError : styles.statusSuccess,
                ]}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={16} color="#15803D" />
                ) : null}
                <Text
                  style={[
                    styles.statusText,
                    status.type === 'error' ? styles.statusErrorText : styles.statusSuccessText,
                  ]}
                >
                  {status.text}
                </Text>
              </View>
            ) : null}

            <Pressable
              onPress={handleSubmit}
              disabled={submitting}
              style={[styles.submitBtn, css('pf-btn-primary')]}
            >
              <Send size={16} color="#FFFFFF" />
              <Text style={styles.submitBtnText}>
                {submitting ? 'Sending...' : 'Send Message'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View>
            <Text style={styles.footerBrand}>{profile.name}</Text>
            <Text style={styles.footerCopy}>
              © {new Date().getFullYear()} {profile.name}. Crafted with React Native Web &amp; CSS.
            </Text>
          </View>

          <Pressable onPress={() => scrollToSection('home')} style={styles.backToTopBtn}>
            <ArrowUp size={15} color="#1D4ED8" />
            <Text style={styles.backToTopText}>Back to Top</Text>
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
    paddingBottom: 42,
  },
  container: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  infoPanel: {
    borderRadius: 24,
    padding: 30,
    justifyContent: 'space-between',
  },
  panelTitle: {
    fontSize: 25,
    lineHeight: 33,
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
    marginBottom: 28,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  channelIcon: {
    width: 42,
    height: 42,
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
    fontSize: 11.5,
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
  socialStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.18)',
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  socialBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  formCard: {
    borderRadius: 24,
    padding: 30,
  },
  formHeading: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F8FBFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: '#0F172A',
  },
  textArea: {
    minHeight: 118,
    textAlignVertical: 'top',
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  statusSuccess: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  statusError: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  statusText: {
    fontSize: 13.5,
    fontWeight: '600',
    flex: 1,
  },
  statusSuccessText: {
    color: '#15803D',
  },
  statusErrorText: {
    color: '#B91C1C',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    marginTop: 64,
    paddingTop: 26,
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  footerBrand: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  footerCopy: {
    fontSize: 13.5,
    color: '#64748B',
    marginTop: 4,
  },
  backToTopBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 999,
  },
  backToTopText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D4ED8',
  },
});
