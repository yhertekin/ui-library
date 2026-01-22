import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Select } from "./Select";

const fruitOptions = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "date", label: "Date" },
  { value: "elderberry", label: "Elderberry" },
  { value: "fig", label: "Fig" },
  { value: "grape", label: "Grape" },
];

const countryOptions = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
  { value: "kr", label: "South Korea" },
  { value: "br", label: "Brazil" },
  { value: "mx", label: "Mexico" },
];

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the select",
    },
    disabled: {
      control: "boolean",
      description: "Disables the select",
    },
    fullWidth: {
      control: "boolean",
      description: "Makes the select full width",
    },
    searchable: {
      control: "boolean",
      description: "Enables search functionality",
    },
  },
  args: {
    options: fruitOptions,
    placeholder: "Select an option",
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    placeholder: "Select a fruit",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Favorite Fruit",
    placeholder: "Select a fruit",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Country",
    placeholder: "Select your country",
    helperText: "This will be used for shipping",
    options: countryOptions,
  },
};

export const WithError: Story = {
  args: {
    label: "Country",
    placeholder: "Select your country",
    error: "Please select a country",
    options: countryOptions,
  },
};

export const WithValue: Story = {
  args: {
    label: "Fruit",
    value: "cherry",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    label: "Small",
    placeholder: "Select...",
  },
};

export const Medium: Story = {
  args: {
    size: "md",
    label: "Medium",
    placeholder: "Select...",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    label: "Large",
    placeholder: "Select...",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        maxWidth: "300px",
      }}
    >
      <Select
        options={fruitOptions}
        size="sm"
        label="Small"
        placeholder="Select..."
      />
      <Select
        options={fruitOptions}
        size="md"
        label="Medium"
        placeholder="Select..."
      />
      <Select
        options={fruitOptions}
        size="lg"
        label="Large"
        placeholder="Select..."
      />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    placeholder: "Cannot select",
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full Width",
    placeholder: "Select an option",
    fullWidth: true,
  },
};

export const Searchable: Story = {
  args: {
    label: "Country",
    placeholder: "Search countries...",
    options: countryOptions,
    searchable: true,
  },
};

export const WithDisabledOptions: Story = {
  args: {
    label: "Plan",
    placeholder: "Select a plan",
    options: [
      { value: "free", label: "Free" },
      { value: "pro", label: "Pro" },
      { value: "enterprise", label: "Enterprise", disabled: true },
      { value: "custom", label: "Custom", disabled: true },
    ],
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("");
    return (
      <div style={{ maxWidth: "300px" }}>
        <Select
          label="Controlled Select"
          options={fruitOptions}
          value={value}
          onChange={setValue}
          placeholder="Select a fruit"
        />
        <p style={{ marginTop: "16px", fontSize: "14px", color: "#6b7280" }}>
          Selected: {value || "None"}
        </p>
      </div>
    );
  },
};

export const FormExample: Story = {
  render: () => {
    const [country, setCountry] = useState("");
    const [language, setLanguage] = useState("en");
    const [timezone, setTimezone] = useState("");

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          maxWidth: "400px",
        }}
      >
        <Select
          label="Country"
          options={countryOptions}
          value={country}
          onChange={setCountry}
          placeholder="Select your country"
          searchable
          fullWidth
        />
        <Select
          label="Language"
          options={[
            { value: "en", label: "English" },
            { value: "es", label: "Spanish" },
            { value: "fr", label: "French" },
            { value: "de", label: "German" },
            { value: "ja", label: "Japanese" },
          ]}
          value={language}
          onChange={setLanguage}
          fullWidth
        />
        <Select
          label="Timezone"
          options={[
            { value: "pst", label: "Pacific Time (PST)" },
            { value: "mst", label: "Mountain Time (MST)" },
            { value: "cst", label: "Central Time (CST)" },
            { value: "est", label: "Eastern Time (EST)" },
            { value: "utc", label: "UTC" },
            { value: "gmt", label: "GMT" },
          ]}
          value={timezone}
          onChange={setTimezone}
          placeholder="Select timezone"
          helperText="Used for scheduling and notifications"
          fullWidth
        />
      </div>
    );
  },
};

/** Filter example */
export const FilterExample: Story = {
  render: () => {
    const [category, setCategory] = useState("all");
    const [sortBy, setSortBy] = useState("newest");

    return (
      <div style={{ display: "flex", gap: "16px", alignItems: "flex-end" }}>
        <Select
          label="Category"
          options={[
            { value: "all", label: "All Categories" },
            { value: "electronics", label: "Electronics" },
            { value: "clothing", label: "Clothing" },
            { value: "books", label: "Books" },
            { value: "home", label: "Home & Garden" },
          ]}
          value={category}
          onChange={setCategory}
          size="sm"
        />
        <Select
          label="Sort By"
          options={[
            { value: "newest", label: "Newest First" },
            { value: "oldest", label: "Oldest First" },
            { value: "price-low", label: "Price: Low to High" },
            { value: "price-high", label: "Price: High to Low" },
            { value: "popular", label: "Most Popular" },
          ]}
          value={sortBy}
          onChange={setSortBy}
          size="sm"
        />
      </div>
    );
  },
};
