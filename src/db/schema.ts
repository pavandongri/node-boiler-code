import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const Users = pgTable("Users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
