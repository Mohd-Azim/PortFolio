import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-24 bg-secondary/20"
      aria-label="Technical Skills — Mohd Azim Senior Software Engineer"
    >
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-medium text-primary">Skills</p>
          <h2 className="section-title mt-2">My toolbelt</h2>
          <p className="section-subtitle">
            A categorized view of technologies I use to ship real products.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.skills.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1 }}
              className="glass-card p-6"
              role="region"
              aria-label={`${group.category} skills`}
            >
              <h3 className="mb-4 font-semibold text-foreground">{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground"
                    itemScope
                    itemType="https://schema.org/DefinedTerm"
                  >
                    <span itemProp="name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
