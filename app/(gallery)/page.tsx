import Link from "next/link"

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item"

import { examplePages, galleryGroups } from "./gallery-items"

export default function GalleryHomePage() {
  return (
    <div className="flex flex-col gap-10">
      <h1 className="font-heading text-2xl font-semibold">Các món</h1>
      {[...galleryGroups, examplePages].map((group) => (
        <section key={group.label} className="flex flex-col gap-3">
          <h2 className="font-heading font-medium">{group.label}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {group.items.map((item) => (
              <li key={item.href} className="flex">
                <Item
                  variant="outline"
                  className="items-start"
                  render={<Link href={item.href} />}
                >
                  <ItemContent>
                    <ItemTitle>{item.title}</ItemTitle>
                    <ItemDescription>{item.description}</ItemDescription>
                  </ItemContent>
                </Item>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
