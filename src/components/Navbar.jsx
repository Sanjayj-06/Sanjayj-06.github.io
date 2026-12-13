import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Menu, X } from 'lucide-react';
import { css, scrollToSection } from '../utils/rnCss';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'talks', label: 'Talks' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ home, activeSection, isScrolled }) {
  const { width } = useWindowDimensions();
  const isCompact = width < 1020;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <View style={[styles.navbar, css('pf-navbar', isScrolled && 'pf-navbar-scrolled')]}>
      <View style={styles.inner}>
        <Pressable onPress={() => handleNavigate('home')}>
          <Text style={styles.brandName}>{home.name}</Text>
        </Pressable>

        {!isCompact ? (
          <View style={styles.linksRow}>
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => handleNavigate(item.id)}
                  style={[styles.navItem, css('pf-nav-link', active && 'pf-nav-link-active')]}
                >
                  <Text style={[styles.navText, active && styles.navTextActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        <View style={styles.rightCol}>
          {!isCompact ? (
            <Pressable
              onPress={() => Linking.openURL(home.links.resume)}
              style={[styles.resumeBtn, css('pf-btn-blue')]}
            >
              <Text style={styles.resumeText}>Resume</Text>
            </Pressable>
          ) : (
            <Pressable
              accessibilityLabel="Toggle navigation menu"
              onPress={() => setMenuOpen((prev) => !prev)}
              style={styles.menuBtn}
            >
              {menuOpen ? <X size={20} color="#0F295C" /> : <Menu size={20} color="#0F295C" />}
            </Pressable>
          )}
        </View>
      </View>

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
              Linking.openURL(home.links.resume);
            }}
            style={[styles.mobileResumeBtn, css('pf-btn-blue')]}
          >
            <Text style={styles.resumeText}>Resume</Text>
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
    maxWidth: 1120,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: -0.2,
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  navItem: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  navText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#475569',
  },
  navTextActive: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resumeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  resumeText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
  },
  menuBtn: {
    width: 38,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 4,
  },
  mobileLink: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  mobileLinkActive: {
    backgroundColor: '#EFF6FF',
  },
  mobileLinkText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#334155',
  },
  mobileLinkTextActive: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
  mobileResumeBtn: {
    marginTop: 8,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
});
