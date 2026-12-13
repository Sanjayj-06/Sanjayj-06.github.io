import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ArrowUp, FileText, Linkedin, Mail, Phone, Send } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { css, scrollToSection } from '../utils/rnCss';

export default function ContactSection({ home }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState({ type: '', text: '' });

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice({ type: 'error', text: 'Please enter your name, email, and message.' });
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Message from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi ${home.name},\n\n${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
    );
    Linking.openURL(`mailto:${home.links.email}?subject=${mailSubject}&body=${mailBody}`);
    setNotice({
      type: 'success',
      text: 'Your email client has been opened with the pre-filled message.',
    });
  };

  return (
    <View nativeID="contact" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader eyebrow="Get In Touch" title="Contact" />

        <View style={css('pf-contact-grid')}>
          {/* Left Royal Blue Direct Info Panel */}
          <View style={[styles.infoPanel, css('pf-blue-panel')]}>
            <View>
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

            <View style={styles.bottomActions}>
              <Pressable
                onPress={() => Linking.openURL(home.links.resume)}
                style={styles.resumePill}
              >
                <FileText size={15} color="#FFFFFF" />
                <Text style={styles.resumePillText}>View Resume</Text>
              </Pressable>
            </View>
          </View>

          {/* Right Elevated White Form */}
          <View style={[styles.formCard, css('pf-card')]}>
            <Text style={styles.formHeading}>Send a Message</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Your Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Jane Doe"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="jane@example.com"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Subject</Text>
              <TextInput
                value={subject}
                onChangeText={setSubject}
                placeholder="Collaboration, speaking invite, or role"
                placeholderTextColor="#94A3B8"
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

            {notice.text ? (
              <View
                style={[
                  styles.noticeBox,
                  notice.type === 'error' ? styles.noticeError : styles.noticeSuccess,
                ]}
              >
                <Text
                  style={[
                    styles.noticeText,
                    notice.type === 'error' ? styles.noticeErrorText : styles.noticeSuccessText,
                  ]}
                >
                  {notice.text}
                </Text>
              </View>
            ) : null}

            <Pressable onPress={handleSubmit} style={[styles.submitBtn, css('pf-btn-primary')]}>
              <Send size={15} color="#FFFFFF" />
              <Text style={styles.submitText}>Send Message</Text>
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
    borderRadius: 24,
    padding: 30,
    justifyContent: 'space-between',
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
    marginBottom: 26,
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
  bottomActions: {
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.18)',
    flexDirection: 'row',
  },
  resumePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 11,
  },
  resumePillText: {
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
    marginBottom: 18,
  },
  fieldGroup: {
    marginBottom: 15,
  },
  label: {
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
    paddingVertical: 11,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: '#0F172A',
  },
  textArea: {
    minHeight: 108,
    textAlignVertical: 'top',
  },
  noticeBox: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 14,
    borderWidth: 1,
  },
  noticeSuccess: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  noticeError: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  noticeText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  noticeSuccessText: {
    color: '#1D4ED8',
  },
  noticeErrorText: {
    color: '#B91C1C',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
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
