import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { FileText, Menu, X } from 'lucide-react';
import { css, scrollToSection } from '../utils/rnCss';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'talks', label: 'Talks' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ profile, activeSection, isScrolled }) {
  const { width } = useWindowDimensions();
  const isCompact = width < 980;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <View style={[styles.navbar, css('pf-navbar', isScrolled && 'pf-navbar-scrolled')]}>
      <View style={styles.inner}>
        {/* Brand Monogram + Name */}
        <Pressable onPress={() => handleNavigate('home')} style={styles.brand}>
          <View style={styles.monogramBox}>
            <Text style={styles.monogramText}>{profile.monogram}</Text>
          </View>
          <View>
            <Text style={styles.brandName}>{profile.name}</Text>
            <Text style={styles.brandSub}>Portfolio</Text>
          </View>
        </Pressable>

        {/* Desktop Links */}
        {!isCompact ? (
          <View style={styles.navLinksRow}>
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => handleNavigate(item.id)}
                  style={[
                    styles.navItem,
                    css('pf-nav-link', active && 'pf-nav-link-active'),
                  ]}
                >
                  <Text style={[styles.navText, active && styles.navTextActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {/* Right CTA + Mobile Toggle */}
        <View style={styles.rightActions}>
          {!isCompact ? (
            <Pressable
              onPress={() => Linking.openURL(profile.links.resume)}
              style={[styles.resumeBtn, css('pf-btn-primary')]}
            >
              <FileText size={15} color="#FFFFFF" />
              <Text style={styles.resumeBtnText}>Resume</Text>
            </Pressable>
          ) : (
            <Pressable
              accessibilityLabel="Toggle navigation menu"
              onPress={() => setMenuOpen((prev) => !prev)}
              style={styles.menuBtn}
            >
              {menuOpen ? <X size={22} color="#0B2D6B" /> : <Menu size={22} color="#0B2D6B" />}
            </Pressable>
          )}
        </View>
      </View>

      {/* Mobile Dropdown Drawer */}
      {isCompact && menuOpen ? (
        <View style={styles.mobileDrawer}>
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => handleNavigate(item.id)}
                style={[styles.mobileLink, active && styles.mobileLinkActive]}
              >
                <Text style={[styles.mobileLinkText, active && styles.mobileLinkTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => {
              setMenuOpen(false);
              Linking.openURL(profile.links.resume);
            }}
            style={[styles.mobileResumeBtn, css('pf-btn-primary')]}
          >
            <FileText size={16} color="#FFFFFF" />
            <Text style={styles.resumeBtnText}>View Resume</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    width: '100%',
  },
  inner: {
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  monogramBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.5,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  brandSub: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2563EB',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  navLinksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  navItem: {
    paddingVertical: 8,
    paddingHorizontal: 13,
  },
  navText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  navTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  resumeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  resumeBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  menuBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
    gap: 6,
  },
  mobileLink: {
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  mobileLinkActive: {
    backgroundColor: '#EFF6FF',
  },
  mobileLinkText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  mobileLinkTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  mobileResumeBtn: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
});
