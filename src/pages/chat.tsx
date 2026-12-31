import Layout from '@theme/Layout';
import Chatbot from '@site/src/components/Chatbot';
import styles from './chat.module.css';

export default function Chat() {
  return (
    <Layout title="AI Assistant" description="Chat with THU Wiki AI Assistant">
      <main className={styles.chat}>
        <Chatbot />
      </main>
    </Layout>
  );
}
