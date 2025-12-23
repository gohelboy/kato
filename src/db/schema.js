import {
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
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
