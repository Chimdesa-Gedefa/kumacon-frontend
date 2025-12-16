import { 
  Award, Users, Shield, Clock, CheckCircle, TrendingUp, 
  Zap, HardHat, Building, PenTool, Layout, Smile, ArrowRight,
  Briefcase, Wrench, Anchor, Hammer, Ruler 
} from "lucide-react";

// 1. Map string names to actual React Components
export const iconMap: any = {
  Award, 
  Users, 
  Shield, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  Zap, 
  HardHat, 
  Building, 
  PenTool, 
  Layout, 
  Smile,
  Briefcase, 
  Wrench, // ✅ Wrench is here, Tool is gone
  Anchor, 
  Hammer, 
  Ruler
};

// 2. Helper function to get the Icon Component safely
export const getIcon = (iconName: string) => {
  return iconMap[iconName] || CheckCircle; 
};