"use client";

import { ContactModal } from "@/components/landing/ui/contact-modal";
import { Modal } from "@/components/landing/ui/modal";
import { useModal } from "@/components/landing/ui/modal-provider";
import { PartnershipModal } from "@/components/landing/ui/partnership-modal";
import { ProjectModal } from "@/components/landing/ui/project-modal";
import { ServiceModal } from "@/components/landing/ui/service-modal";
import { TalkModal } from "@/components/landing/ui/talk-modal";
import { TeamMemberModal } from "@/components/landing/ui/team-member-modal";
import type { ChatContext, Partnership, Project, Service, TeamMember } from "@/content/types";

interface ModalRendererProps {
  onOpenContact?: () => void;
  onChatClick?: () => void;
  /** Service, step and project buttons open the chat with that item as context. */
  onOpenChatWithContext?: (context: ChatContext) => void;
}

export function ModalRenderer({ onOpenContact, onChatClick, onOpenChatWithContext }: ModalRendererProps) {
  const { modalData, closeModal, isOpen, openContactModal } = useModal();
  const modalSize =
    modalData.type === "project" ? "wide" : modalData.type === "talk" ? "narrow" : "default";
  const modalVariant = modalData.type === "teamMember" ? "soft" : "softDark";

  const renderContent = () => {
    switch (modalData.type) {
      case "project":
        return (
          <ProjectModal
            key={(modalData.data as Project).title}
            project={modalData.data as Project}
            {...(onOpenChatWithContext && { onOpenChat: onOpenChatWithContext })}
          />
        );
      case "service":
        return (
          <ServiceModal
            service={modalData.data as Service}
            {...(onOpenChatWithContext && { onOpenChat: onOpenChatWithContext })}
          />
        );
      case "partnership":
        return (
          <PartnershipModal
            partnership={modalData.data as Partnership}
            {...(onOpenChatWithContext && { onOpenChat: onOpenChatWithContext })}
          />
        );
      case "contact":
        return <ContactModal {...(onChatClick && { onChatClick })} />;
      case "talk":
        return (
          <TalkModal
            onOpenForm={openContactModal}
            {...(onChatClick && { onOpenAssistant: onChatClick })}
          />
        );
      case "teamMember":
        return (
          <TeamMemberModal
            member={modalData.data as TeamMember}
            {...(onOpenContact && { onOpenContact })}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={closeModal} size={modalSize} variant={modalVariant}>
      {renderContent()}
    </Modal>
  );
}
