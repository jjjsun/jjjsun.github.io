import Image from "next/image";

import TechBadgeList from "@/components/TechBadge/TechBadgeList";

import * as styles from "./ProjectCard.css";
import ProjectModal from "./ProjectModal";
import { IProject } from "./types";

type TProjectCardProps = {
  project: IProject;
  index: number;
  total: number;
};

export default function ProjectCard({ project, index, total }: TProjectCardProps) {
  const { name, period, org, summary, metric, role, stack, thumbnail } = project;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <article className={styles.card}>
      <div className={styles.content}>
        <p className={styles.meta}>
          <span className={styles.order}>
            {pad(index + 1)} / {pad(total)}
          </span>
          <span className={styles.period}>{period}</span>
          <span className={styles.period}>{org}</span>
        </p>
        <ProjectModal project={project} />
        <p className={styles.summary}>{summary}</p>
        <div className={styles.metricBox}>
          <p className={styles.metricLabel}>핵심 성과</p>
          <ul className={styles.metricList}>
            {metric.map((item) => (
              <li key={item} className={styles.metric}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <dl className={styles.info}>
          <div className={styles.infoRow}>
            <dt className={styles.infoLabel}>역할</dt>
            <dd className={styles.infoText}>{role}</dd>
          </div>
          <div className={styles.infoRow}>
            <dt className={styles.infoLabel}>기술 스택</dt>
            <dd className={styles.infoText}>
              <TechBadgeList items={stack} />
            </dd>
          </div>
        </dl>
        <p className={styles.hint}>카드를 누르면 상세 내용을 볼 수 있어요</p>
      </div>
      <div className={styles.thumbnail}>
        <Image
          src={thumbnail}
          alt={`${name} 대표 화면`}
          fill
          sizes="(max-width:820px) 100vw, 700px"
          className={styles.thumbnailImage}
        />
      </div>
    </article>
  );
}
