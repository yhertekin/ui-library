import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "../Button";
import { Stack } from "../Stack";
import { Input } from "../Input";

const meta: Meta<typeof Modal> = {
  title: "Feedback/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "full"],
      description: "Size variant",
    },
    closeOnOverlayClick: {
      control: "boolean",
      description: "Close when clicking overlay",
    },
    closeOnEscape: {
      control: "boolean",
      description: "Close when pressing Escape",
    },
    showCloseButton: {
      control: "boolean",
      description: "Show close button",
    },
    centered: {
      control: "boolean",
      description: "Center modal vertically",
    },
  },
  args: {
    size: "md",
    closeOnOverlayClick: true,
    closeOnEscape: true,
    showCloseButton: true,
    centered: false,
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

/** Basic modal with title */
export const Default: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Modal Title"
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              This is a basic modal with a title and close button. Click outside
              or press Escape to close.
            </p>
          </Modal.Body>
        </Modal>
      </>
    );
  },
};

/** Modal with footer actions */
export const WithFooter: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Confirm Action"
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              Are you sure you want to proceed with this action?
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

/** Small modal */
export const Small: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Small Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Small Modal"
          size="sm"
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              This is a small modal (400px max-width).
            </p>
          </Modal.Body>
        </Modal>
      </>
    );
  },
};

/** Large modal */
export const Large: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Large Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Large Modal"
          size="lg"
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              This is a large modal (700px max-width). Good for forms and
              detailed content.
            </p>
          </Modal.Body>
        </Modal>
      </>
    );
  },
};

/** All sizes comparison */
export const AllSizes: Story = {
  render: () => {
    const [openSize, setOpenSize] = useState<string | null>(null);
    const sizes = ["sm", "md", "lg", "xl"] as const;

    return (
      <>
        <Stack direction="horizontal" spacing="sm">
          {sizes.map((size) => (
            <Button key={size} onClick={() => setOpenSize(size)}>
              {size.toUpperCase()}
            </Button>
          ))}
        </Stack>
        {sizes.map((size) => (
          <Modal
            key={size}
            isOpen={openSize === size}
            onClose={() => setOpenSize(null)}
            title={`${size.toUpperCase()} Modal`}
            size={size}
          >
            <Modal.Body>
              <p style={{ margin: 0 }}>This is a {size} sized modal.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button onClick={() => setOpenSize(null)}>Close</Button>
            </Modal.Footer>
          </Modal>
        ))}
      </>
    );
  },
};

/** Vertically centered modal */
export const Centered: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Centered Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Centered Modal"
          centered
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              This modal is vertically centered in the viewport.
            </p>
          </Modal.Body>
        </Modal>
      </>
    );
  },
};

/** Form modal */
export const FormModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Form</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Create Account"
          size="sm"
        >
          <Modal.Body>
            <Stack spacing="md">
              <Input label="Full Name" placeholder="John Doe" fullWidth />
              <Input
                label="Email"
                type="email"
                placeholder="john@example.com"
                fullWidth
              />
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                fullWidth
              />
            </Stack>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsOpen(false)}>
              Create Account
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

/** Confirmation dialog */
export const ConfirmationDialog: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setIsOpen(true)}>
          Delete Item
        </Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Delete Item"
          size="sm"
          centered
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              Are you sure you want to delete this item? This action cannot be
              undone.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setIsOpen(false)}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

/** Long content with scroll */
export const LongContent: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Long Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Terms and Conditions"
        >
          <Modal.Body>
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i} style={{ margin: "0 0 16px" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
            ))}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Decline
            </Button>
            <Button variant="primary" onClick={() => setIsOpen(false)}>
              Accept
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

/** No close on overlay click */
export const NoOverlayClose: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Protected Modal"
          closeOnOverlayClick={false}
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              This modal cannot be closed by clicking the overlay. Use the close
              button or press Escape.
            </p>
          </Modal.Body>
        </Modal>
      </>
    );
  },
};

/** No close button */
export const NoCloseButton: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Action Required"
          showCloseButton={false}
          closeOnOverlayClick={false}
        >
          <Modal.Body>
            <p style={{ margin: 0 }}>
              This modal requires you to make a choice. You must click one of
              the buttons below.
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Decline
            </Button>
            <Button variant="primary" onClick={() => setIsOpen(false)}>
              Accept
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};

/** Custom header */
export const CustomHeader: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          showCloseButton={false}
        >
          <Modal.Header>
            <Stack
              direction="horizontal"
              justify="between"
              align="center"
              fullWidth
            >
              <Stack direction="horizontal" spacing="sm" align="center">
                <span style={{ fontSize: "24px" }}>🎉</span>
                <div>
                  <h3 style={{ margin: 0 }}>Congratulations!</h3>
                  <p style={{ margin: 0, fontSize: "14px", color: "#6b7280" }}>
                    You've completed the setup
                  </p>
                </div>
              </Stack>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "20px",
                }}
              >
                ✕
              </button>
            </Stack>
          </Modal.Header>
          <Modal.Body>
            <p style={{ margin: 0 }}>Your account is now ready to use.</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={() => setIsOpen(false)}>
              Get Started
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
};
