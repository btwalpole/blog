import { HtmlBasePlugin } from "@11ty/eleventy";

const formatDate = (options) => {
  const formatter = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options });
  return (date) => formatter.format(date);
};

export default function (eleventyConfig) {
  // Lets links like /css/site.css work when the site is served from a subfolder.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");

  eleventyConfig.addFilter("dayMonth", formatDate({ day: "numeric", month: "long" }));
  eleventyConfig.addFilter("fullDate", formatDate({ day: "numeric", month: "long", year: "numeric" }));
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  eleventyConfig.addFilter("pieceCount", (columns) => columns.flat().length);

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  eleventyConfig.addCollection("boards", (api) =>
    api.getFilteredByTag("board").sort((a, b) => a.data.order - b.data.order),
  );

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
