using Xunit;
using System.Collections.Generic;
using GildedRoseKata;
using System.Runtime.CompilerServices;

namespace GildedRoseTests;

public class GildedRoseTests
{
    [Theory]
    [MemberData(nameof(GildedRoseTestData))]
    public void ExampleTest(string name, int inputSellIn, int[] expectedSellInByDays, int inputQuality, int[] expectedQualityByDays)
    {
        IList<Item> Items = new List<Item> { new Item { Name = name, SellIn = inputSellIn, Quality = inputQuality } };
        GildedRose app = new GildedRose(Items);

        // take 3 days
        for (int i = 0; i < 3; i++)
        {
            app.UpdateQuality();
            Assert.Equal(name, Items[0].Name);
            Assert.Equal(expectedSellInByDays[i], Items[0].SellIn);
            Assert.Equal(expectedQualityByDays[i], Items[0].Quality);
        }
    }

    public static IEnumerable<object[]> GildedRoseTestData()
    {
        yield return new object[] { "Cheesy Beezy", 10, new int[] { 9, 8, 7 }, 20, new int[] { 19, 18, 17 } };
        yield return new object[] { "Aged Brie", 10, new int[] { 9, 8, 7 }, 38, new int[] { 39, 40, 40 } };
        yield return new object[] { "Sulfuras, Hand of Ragnaros", -1, new int[] { -1, -1, -1 }, 80, new int[] { 80, 80, 80 } };
        yield return new object[] { "Backstage passes to a TAFKAL80ETC concert", 9, new int[] { 8, 7, 6 }, 30, new int[] { 31, 34, 37 } };
        yield return new object[] { "Backstage passes to a TAFKAL80ETC concert", 3, new int[] { 2, 1, 0 }, 35, new int[] { 39, 40, 40 } };
        yield return new object[] { "Backstage passes to a TAFKAL80ETC concert", 1, new int[] { 0, -1, -2 }, 1, new int[] { 5, 0, 0 } };
        yield return new object[] { "Backstage passes to a TAFKAL80ETC concert", 0, new int[] { -1, -2, -3 }, 20, new int[] { 0, 0, 0 } };
        yield return new object[] { "Conjured Mana Cake", 3, new int[] { 2, 1, 0 }, 5, new int[] { 3, 1, 0 } };
        yield return new object[] { "Conjured Mana Cake", 1, new int[] { 0, -1, -2 }, 15, new int[] { 13, 9, 5 } };
        yield return new object[] { "Foo", 0, new int[] { -1, -2, -3 }, 0, new int[] { 0, 0, 0 } };
    }
}