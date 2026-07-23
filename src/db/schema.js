import {
  boolean,
  doublePrecision,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const katos = pgTable("katos", {
  id: uuid("id").defaultRandom().primaryKey(),
  katoName: text("kato_name").notNull(),
  ownerName: text("owner_name").notNull(),
  contactNumber: text("contact_number").notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  isOpen: boolean("is_open").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const fishListings = pgTable("fish_listings", {
  id: uuid("id").defaultRandom().primaryKey(),
  katoId: uuid("kato_id")
    .notNull()
    .references(() => katos.id, { onDelete: "cascade" }),
  fishName: text("fish_name").notNull(),
  pricePerKg: doublePrecision("price_per_kg").notNull(),
  status: text("status").notNull().default("available"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
