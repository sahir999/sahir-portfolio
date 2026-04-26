"use client";

import { Card, Column, Row, Heading, Text, Badge, Flex, SmartLink } from "@once-ui-system/core";

interface Project {
  id: string;
  slug: string;
  title: string;
  duration: string;
  summary: string;
  technologies: string[];
}

const projects: Project[] = [
  {
    id: "gecko",
    slug: "gecko",
    title: "Gecko — AI Recruitment Agent Platform",
    duration: "2025",
    summary: "AI recruitment platform automating phone interviews for 500+ candidates monthly, reducing screening time by 60%.",
    technologies: ["React.js", "Next.js", "TypeScript", "Zustand", "TanStack Query", "REST APIs"],
  },
  {
    id: "ipi",
    slug: "ipi-singapore",
    title: "IPI Singapore — Innovation Partner for Impact",
    duration: "2026",
    summary: "Dynamic enterprise website built with Next.js and Drupal CMS for scalable content and SEO-first delivery.",
    technologies: ["Next.js", "Drupal CMS", "TypeScript", "TanStack Query", "Zustand"],
  },
];

export function WorkProjects() {
  return (
    <Column fillWidth gap="xl" paddingX="s" marginBottom="xl">
      <Row gap="l" wrap>
        {projects.map((project) => (
          <SmartLink
            key={project.id}
            href={`/work/${project.slug}`}
            style={{ textDecoration: "none", color: "inherit", flex: "1 1 280px", minWidth: 260 }}
          >
            <Card
              direction="column"
              radius="l"
              padding="l"
              gap="s"
              style={{ border: "1px solid var(--once-ui-color-neutral-alpha-weak)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={(e) => {
                const card = e.currentTarget as HTMLElement;
                card.style.transform = "translateY(-4px)";
                card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                const card = e.currentTarget as HTMLElement;
                card.style.transform = "none";
                card.style.boxShadow = "none";
              }}
            >
              <Flex horizontal="between" vertical="center">
                <Heading variant="heading-strong-m" wrap="balance">
                  {project.title}
                </Heading>
                <Badge effect={false}>{project.duration}</Badge>
              </Flex>
              <Text variant="body-default-s" onBackground="neutral-weak" wrap="balance">
                {project.summary}
              </Text>
              <Flex gap="8" wrap>
                {project.technologies.map((tech) => (
                  <Badge key={tech} effect={false}>{tech}</Badge>
                ))}
              </Flex>
            </Card>
          </SmartLink>
        ))}
      </Row>
    </Column>
  );
}
