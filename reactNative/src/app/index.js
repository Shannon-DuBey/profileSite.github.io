import { ScrollView, StyleSheet, View } from 'react-native';
import About from '../components/sections/About.js';
import Background from '../components/sections/Background.js';
import Contact from '../components/sections/Contact.js';
import Experience from '../components/sections/Experience.js';
import Footer from '../components/sections/Footer.js';
import Hero from '../components/sections/Hero.js';
import Nav from '../components/sections/Nav.js';
import Projects from '../components/sections/Projects.js';
import Skills from '../components/sections/Skills.js';
import { projects } from '../data/site.js';
import useThemeColors from '../theme/useThemeColors.js';

export default function HomeScreen() {
  const colors = useThemeColors();

  return (
    <ScrollView
      nativeID="top"
      stickyHeaderIndices={[0]}
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      <Nav />
      <View accessibilityRole="main" style={styles.main}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        {projects.show !== false && <Projects />}
        <Background />
        <Contact />
      </View>
      <Footer />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  main: {
    width: '100%',
  },
});
