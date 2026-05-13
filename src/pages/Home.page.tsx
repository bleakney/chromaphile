import { Typography } from "@mantine/core";
import { ArrowCircleRightIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import GradientText from "../components/GradientText/GradientText";
import Marquee from '../components/Marquee/Marquee';
import type { FC } from "react";
import { Link } from "react-router-dom";

export const Home: FC = () => {

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%'}}>
      <div style={{display: 'flex', height: '100%', alignItems: 'center'}}>
        <Marquee>
          <Typography style={{ 'display': 'flex', paddingRight: '1em', fontSize: '20em', fontWeight: 700}}>
            <GradientText colors={['#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff' ]} animationSpeed={3} showBorder={false}>c</GradientText>
            <GradientText colors={['#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a',]} animationSpeed={3} showBorder={false}>h</GradientText>
            <GradientText colors={['#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a','#fb8a33',]} animationSpeed={3} showBorder={false}>r</GradientText>
            <GradientText colors={['#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30',]} animationSpeed={3} showBorder={false}>o</GradientText>
            <GradientText colors={['#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b',]} animationSpeed={3} showBorder={false}>m</GradientText>
            <GradientText colors={['#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff',]} animationSpeed={3} showBorder={false}>a</GradientText>
            <GradientText colors={['#f870ff', '#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff',]} animationSpeed={3} showBorder={false}>p</GradientText>
            <GradientText colors={['#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', ]} animationSpeed={3} showBorder={false}>h</GradientText>
            <GradientText colors={['#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a',]} animationSpeed={3} showBorder={false}>i</GradientText>
            <GradientText colors={['#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33',]} animationSpeed={3} showBorder={false}>l</GradientText>
            <GradientText colors={['#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30', ]} animationSpeed={3} showBorder={false}>e</GradientText>
          </Typography>
        </Marquee>
        <Marquee>
          <Typography style={{ 'display': 'flex', paddingRight: '1em', fontSize: '20em', fontWeight: 700}}>
            <GradientText colors={['#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff' ]} animationSpeed={3} showBorder={false}>c</GradientText>
            <GradientText colors={['#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a',]} animationSpeed={3} showBorder={false}>h</GradientText>
            <GradientText colors={['#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a','#fb8a33',]} animationSpeed={3} showBorder={false}>r</GradientText>
            <GradientText colors={['#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30',]} animationSpeed={3} showBorder={false}>o</GradientText>
            <GradientText colors={['#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b',]} animationSpeed={3} showBorder={false}>m</GradientText>
            <GradientText colors={['#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff',]} animationSpeed={3} showBorder={false}>a</GradientText>
            <GradientText colors={['#f870ff', '#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff',]} animationSpeed={3} showBorder={false}>p</GradientText>
            <GradientText colors={['#fb334a', '#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', ]} animationSpeed={3} showBorder={false}>h</GradientText>
            <GradientText colors={['#fb8a33', '#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a',]} animationSpeed={3} showBorder={false}>i</GradientText>
            <GradientText colors={['#fbbe30', '#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33',]} animationSpeed={3} showBorder={false}>l</GradientText>
            <GradientText colors={['#2dfa3b', '#3fecff', '#ad4aff', '#f870ff', '#fb334a', '#fb8a33', '#fbbe30', ]} animationSpeed={3} showBorder={false}>e</GradientText>
          </Typography>
        </Marquee>
      </div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Link to="/create" style={{ textDecoration: 'none' }}>
            <motion.button style={{ backgroundColor: '#fb334a', color: '#fffbff', border: 'none', borderRadius: '40px', padding: '24px', margin: '64px', fontSize: '24px', fontFamily: 'Source Code Pro, monospace', display: 'flex', gap: '12px', alignItems: 'center', cursor: 'pointer' }} whileHover={{ scale: 1.1, transition: { duration: 0.1 }}} transition={{ duration: 0.1 }}>
                Get Started <ArrowCircleRightIcon size={32}/>
            </motion.button>
        </Link>
      </div>
      </div>
    </div>
  );
}
