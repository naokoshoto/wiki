import React from "react";
import Admonition from "@theme/Admonition";
import CodeBlock from "@theme/CodeBlock";

export default function FlashingPreparation() {
  return (
    <>
      <Admonition type="caution">
        This step is required to prevent boot issues or permanent device
        bricking. Skipping it may leave your device stuck in EDL mode with no
        easy recovery. Do not skip it.
      </Admonition>
      <ol>
        <li>
          Download the copy-partitions zip from{" "}
          <a href="https://mirrorbits.lineageos.org/tools/copy-partitions-20220613-signed.zip">
            here
          </a>
          .
        </li>
        <li>Reboot into recovery mode.</li>
        <li>
          Select <strong>Apply update &gt; Apply from ADB</strong>.
        </li>
        <li>
          Sideload the file using:
          <CodeBlock>
            adb sideload copy-partitions-20220613-signed.zip
          </CodeBlock>
        </li>
        <li>
          When presented with a screen that says{" "}
          <strong>Signature verification failed</strong>, press{" "}
          <strong>Yes</strong>.
        </li>
      </ol>
    </>
  );
}
