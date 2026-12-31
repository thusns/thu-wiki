import styles from './styles.module.css';

export default function Chatbot() {
  return (
    <iframe
      className={styles.frame}
      src="https://udify.app/chatbot/G3NlLLr4cfsSo9Xa"
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
      referrerPolicy="no-referrer"
      allow="microphone https://udify.app"
      title="THU Wiki Chatbot"
    />
  );
}
