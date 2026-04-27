using System;
using System.Collections.Generic;
using System.Diagnostics.Metrics;
using System.Linq;
using System.Reflection.Metadata.Ecma335;

namespace GildedRoseKata;

public class GildedRose
{
    IList<Item> Items;

    public GildedRose(IList<Item> Items)
    {
        this.Items = Items;
    }

    public void UpdateQuality()
    {
        if (Items == null || !Items.Any()) return;

        Items.ToList().ForEach(item =>
        {
            if(item.Name == "Sulfuras, Hand of Ragnaros")
            {
                // Requirements: "Sulfuras", being a legendary item, never has to be sold or decreases in Quality
                return;
            }
            item.SellIn -= 1;
            if (item.Quality < 40 && item.Quality > 0)
            {
                var newQuality = item.Quality;

                // RQUIREMENT: Once the sell by date has passed, Quality degrades twice as fast
                // ONLY DEGRADES!
                var decreaseMultipler = item.SellIn < 0 ? 2 : 1;

                switch (item.Name)
                {
                    case "Aged Brie":
                        // REQUIREMENT: "Aged Brie" actually increases in Quality the older it gets
                        newQuality += 1;
                        break;
                    case "Backstage passes to a TAFKAL80ETC concert":
                        if (item.SellIn < 0)
                        {
                            // REQUIREMENTS: Quality drops to 0 after the concert
                            newQuality = 0;
                            break;
                        }
                        newQuality +=
                            item.SellIn < 3
                                // REQUIREMENTS: Quality increases by 4 when there are 2 days or less;
                                ? 4
                                : item.SellIn < 8
                                    // REQUIREMENTS: Quality increases by 3 when there are 7 days or less;
                                    ? 3
                                    // REQUIREMENTS: like aged brie, increases in Quality as its SellIn value approaches;
                                    : 1;
                        break;
                    case "Conjured Mana Cake":
                        // REQUIREMENTS: "Conjured" items degrade in Quality twice as fast as normal items
                        newQuality -= (decreaseMultipler * 2);
                        break;
                    default:
                        newQuality -= (decreaseMultipler * 1);
                        break;
                }
                item.Quality = newQuality;
            }


            if (item.Quality > 40)
            {
                // REQUIREMENT: The Quality of an item is never more than 40
                item.Quality = 40;
            }

            if (item.Quality < 0)
            {
                // REQUIREMENT: The Quality of an item is never negative
                item.Quality = 0;
            }
        });
    }
}