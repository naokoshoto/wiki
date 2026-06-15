import React from "react";
import CodeBlock from "@theme/CodeBlock";

export default function InstallRom({ codename, prefix = "ota-halcyon" }) {
  return (
    <ol>
      <li>Download the latest release of Halcyon.</li>
      <li>Reboot into recovery mode.</li>
      <li>Perform a Format data.</li>
      <li>Return to the main menu.</li>
      <li>Select Apply update &gt; Apply from ADB.</li>
      <li>
        Now you can start sideloading by this command:
        <CodeBlock>
          {`adb sideload ${prefix}_${codename}-xxxxx.zip`}
        </CodeBlock>
      </li>
    </ol>
  );
}
