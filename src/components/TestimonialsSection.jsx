import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import EmptySheetState from './EmptySheetState';
import FormattedText from './FormattedText';
import { css } from '../utils/rnCss';

export default function TestimonialsSection({ testimonials, loading, error }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { width } = useWindowDimensions();
  const arrowOffset = width < 680 ? -16 : -56;
  const activeTestimonial = testimonials[activeIndex];

  useEffect(() => {
    if (testimonials.length < 2) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % testimonials.length);
  };

  const initials = activeTestimonial?.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

  return (
    <View nativeID="testimonials" style={[styles.section, css('pf-section-ice')]}>
      <View style={styles.container}>
        <SectionHeader title="Testimonials" />

        {!activeTestimonial ? (
          <EmptySheetState loading={loading} error={error} tabName="Testimonials" />
        ) : (
          <View style={styles.carousel}>
            <View
              key={activeTestimonial.id}
              style={[
                styles.card,
                css('pf-card pf-testimonial-slide'),
              ]}
            >
              <View style={styles.person}>
                {activeTestimonial.photo ? (
                  <Image
                    source={{ uri: activeTestimonial.photo }}
                    style={styles.photo}
                    resizeMode="cover"
                    accessibilityLabel={activeTestimonial.name}
                  />
                ) : (
                  <View style={styles.initialsAvatar}>
                    <Text style={styles.initials}>{initials}</Text>
                  </View>
                )}
                <View style={styles.personDetails}>
                  <Text style={styles.name}>{activeTestimonial.name}</Text>
                  {activeTestimonial.designation ? (
                    <Text style={styles.designation}>{activeTestimonial.designation}</Text>
                  ) : null}
                  {activeTestimonial.institution ? (
                    <Text style={styles.institution}>{activeTestimonial.institution}</Text>
                  ) : null}
                </View>
              </View>

              {activeTestimonial.content ? (
                <FormattedText style={styles.content}>
                  {activeTestimonial.content}
                </FormattedText>
              ) : null}
            </View>

            {testimonials.length > 1 ? (
              <>
                <Pressable
                  onPress={showPrevious}
                  style={[
                    styles.arrowButton,
                    { left: arrowOffset },
                    css('pf-action-pill'),
                  ]}
                  accessibilityLabel="Previous testimonial"
                >
                  <ChevronLeft size={18} color="#1D4ED8" />
                </Pressable>
                <Pressable
                  onPress={showNext}
                  style={[
                    styles.arrowButton,
                    { right: arrowOffset },
                    css('pf-action-pill'),
                  ]}
                  accessibilityLabel="Next testimonial"
                >
                  <ChevronRight size={18} color="#1D4ED8" />
                </Pressable>

                <View style={styles.dots}>
                  {testimonials.map((testimonial, index) => (
                    <Pressable
                      key={testimonial.id}
                      onPress={() => setActiveIndex(index)}
                      style={[
                        styles.dot,
                        index === activeIndex && styles.activeDot,
                      ]}
                      accessibilityLabel={`Show testimonial ${index + 1}`}
                      accessibilityState={{ selected: index === activeIndex }}
                    />
                  ))}
                </View>
              </>
            ) : null}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    paddingVertical: 76,
  },
  container: {
    maxWidth: 980,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  carousel: {
    width: '100%',
    position: 'relative',
  },
  card: {
    borderRadius: 20,
    padding: 28,
    minHeight: 210,
  },
  person: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 22,
  },
  photo: {
    width: 68,
    height: 68,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
  },
  initialsAvatar: {
    width: 68,
    height: 68,
    borderRadius: 999,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  personDetails: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '700',
    color: '#0B2D6B',
  },
  designation: {
    fontSize: 14.5,
    lineHeight: 21,
    color: '#334155',
    marginTop: 2,
  },
  institution: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
  },
  content: {
    fontSize: 15.5,
    lineHeight: 25,
    textAlign: 'justify',
    color: '#334155',
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 18,
  },
  arrowButton: {
    position: 'absolute',
    top: '50%',
    width: 40,
    height: 40,
    marginTop: -20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#CBD5E1',
  },
  activeDot: {
    width: 22,
    backgroundColor: '#1D4ED8',
  },
});
