import { motion } from "framer-motion";
import { Utensils, Coffee, Sun, Moon } from "lucide-react";

const menu = [
  { day: "Monday", breakfast: "Alu Paratha + Tea", lunch: "Dal Mash + Salad", dinner: "Chicken Korma + Roti" },
  { day: "Tuesday", breakfast: "Omelet + Bread + Tea", lunch: "Mix Veg + Yogurt", dinner: "Dal Chawal + Shami" },
  { day: "Wednesday", breakfast: "Chana Chatpat + Tea", lunch: "Aloo Palak", dinner: "Chicken Biryani + Raita" },
  { day: "Thursday", breakfast: "Boiled Egg + Bread", lunch: "Kari Pakora + Chawal", dinner: "Mix Sabzi + Roti" },
  { day: "Friday", breakfast: "Halwa Puri + Tea", lunch: "Dal Mong", dinner: "Pulao + Chicken Roast" },
  { day: "Saturday", breakfast: "French Toast + Tea", lunch: "Aloo Gobhi", dinner: "Chicken Jalfrezi" },
  { day: "Sunday", breakfast: "Special Naan Chana", lunch: "Dal Chana", dinner: "White Karahi + Cold Drink" },
];

export default function MessMenu() {
  return (
    <section id="menu" className="py-24 px-6 bg-surface-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-600 font-bold text-xs uppercase tracking-widest mb-6"
          >
            <Utensils size={16} />
            Weekly Mess Menu
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
            Hygienic & <span className="text-primary-500 italic">Nutritious Meals</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            We provide 3-time quality meals prepared with fresh ingredients and maximum hygiene standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menu.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex justify-between items-center border-b border-slate-50 pb-3">
                {item.day}
                <span className="text-[10px] bg-slate-100 px-2 py-1 rounded text-slate-400">Regular</span>
              </h3>
              
              <div className="space-y-4">
                <MealItem icon={<Coffee size={14} className="text-amber-500" />} label="Breakfast" value={item.breakfast} />
                <MealItem icon={<Sun size={14} className="text-orange-500" />} label="Lunch" value={item.lunch} />
                <MealItem icon={<Moon size={14} className="text-indigo-500" />} label="Dinner" value={item.dinner} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MealItem({ icon, label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 opacity-60">
        {icon}
        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">{label}</span>
      </div>
      <p className="text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}
