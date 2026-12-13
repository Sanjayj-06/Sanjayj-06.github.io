import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { FileText, Menu, X } from 'lucide-react';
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
  const isCompact = width < 1040;
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = home.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  const handleNavigate = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <View style={[styles.navbar, css('pf-navbar', isScrolled && 'pf-navbar-scrolled')]}>
      <View style={styles.inner}>
        <Pressable onPress={() => handleNavigate('home')} style={styles.brand}>
          <View style={styles.monogram}>
            <Text style={styles.monogramText}>{initials}</Text>
          </View>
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
              style={[styles.resumeBtn, css('pf-btn-primary')]}
            >
              <FileText size={14} color="#FFFFFF" />
              <Text style={styles.resumeText}>Resume</Text>
            </Pressable>
          ) : (
            <Pressable
              accessibilityLabel="Toggle navigation menu"
              onPress={() => setMenuOpen((prev) => !prev)}
              style={styles.menuBtn}
            >
              {menuOpen ? <X size={20} color="#0B2D6B" /> : <Menu size={20} color="#0B2D6B" />}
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
            style={[styles.mobileResumeBtn, css('pf-btn-primary')]}
          >
            <FileText size={15} color="#FFFFFF" />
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
    maxWidth: 1180,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  monogram: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#1D4ED8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  navItem: {
    paddingVertical: 7,
    paddingHorizontal: 11,
  },
  navText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#334155',
  },
  navTextActive: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resumeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  resumeText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  menuBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    paddingHorizontal: 24,
    paddingBottom: 18,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DBEAFE',
    gap: 4,
  },
  mobileLink: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  mobileLinkActive: {
    backgroundColor: '#EFF6FF',
  },
  mobileLinkText: {
    fontSize: 14.5,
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
    paddingVertical: 11,
    borderRadius: 10,
  },
});
